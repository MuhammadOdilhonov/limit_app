import CreateArizaModal from '@/components/CreateArizaModal';
import DetailModal from '@/components/DetailModal';
import KalkulyatorModal from '@/components/KalkulyatorModal';
import StatusBadge from '@/components/StatusBadge';
import { useAppContext, BACKEND_URL } from '@/context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const C = {
  primary: '#1B2A4A',
  blue: '#2563EB',
  blueBg: '#EFF6FF',
  bg: '#F0F2F5',
  card: '#FFFFFF',
  border: '#E5E7EB',
  text: '#111827',
  textSub: '#6B7280',
  green: '#16A34A',
  red: '#DC2626',
};

const STATUS_OPTIONS = [
  { label: 'Barchasi', value: '' },
  { label: 'Bekor qilindi', value: 'bekor' },
  { label: 'Identifikatsiya tekshiruvida', value: 'tekshiruv' },
  { label: 'Identifikatsiya tekshiruvida', value: 'identifikatsiya' },
  { label: 'Shaxsni tasdiqlash kutilmoqda', value: 'shaxs_tasdiq' },
  { label: 'Karta briktirilish kutilmoqda', value: 'karta_birik' },
  { label: 'Tasdiqlandi', value: 'tasdiqlandi' },
];

function fmtDate(v: string) {
  const n = v.replace(/\D/g, '').slice(0, 8);
  if (n.length <= 2) return n;
  if (n.length <= 4) return `${n.slice(0, 2)}.${n.slice(2)}`;
  return `${n.slice(0, 2)}.${n.slice(2, 4)}.${n.slice(4)}`;
}
function fmtMoney(v: string) {
  return v.replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}
function fmtPhone(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 12);
  const n = d.startsWith('998') ? d.slice(3) : d;
  if (!n) return '';
  if (n.length <= 2) return `+998 (${n}`;
  if (n.length <= 5) return `+998 (${n.slice(0, 2)}) ${n.slice(2)}`;
  if (n.length <= 7) return `+998 (${n.slice(0, 2)}) ${n.slice(2, 5)} ${n.slice(5)}`;
  return `+998 (${n.slice(0, 2)}) ${n.slice(2, 5)} ${n.slice(5, 7)} ${n.slice(7, 9)}`;
}

function ArizaFilterModal({ visible, onClose, onApply, initial = null }) {
  const [fish, setFish] = useState(initial?.fish || '');
  const [passport, setPassport] = useState(initial?.passport || '');
  const [jshshir, setJshshir] = useState(initial?.jshshir || '');
  const [phone, setPhone] = useState(initial?.phone || '');
  const [holat, setHolat] = useState(initial?.holat || '');
  const [sanadan, setSanadan] = useState(initial?.sanadan || '');
  const [sanagacha, setSanagacha] = useState(initial?.sanagacha || '');
  const [summadan, setSummadan] = useState(initial?.summadan || '');
  const [summagacha, setSummagacha] = useState(initial?.summagacha || '');
  const [showStatusList, setShowStatusList] = useState(false);

  function handleApply() {
    onApply({ fish, passport, jshshir, phone, holat, sanadan, sanagacha, summadan, summagacha });
    onClose();
  }
  function handleClear() {
    setFish(''); setPassport(''); setJshshir(''); setPhone('');
    setHolat(''); setSanadan(''); setSanagacha(''); setSummadan(''); setSummagacha('');
    onApply(null);
    onClose();
  }

  const activeStatus = STATUS_OPTIONS.find(o => o.value === holat) || STATUS_OPTIONS[0];

  return (
    <Modal visible={visible} animationType="slide" transparent statusBarTranslucent>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={fStyles.overlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
          <View style={fStyles.sheet}>
            <View style={fStyles.handle} />
            <View style={fStyles.hdr}>
              <Text style={fStyles.title}>Filter</Text>
              <TouchableOpacity onPress={onClose} style={fStyles.closeBtn}>
                <Ionicons name="close" size={24} color={C.text} />
              </TouchableOpacity>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={fStyles.form}>
                <Text style={fStyles.lbl}>F.I.SH</Text>
                <TextInput style={fStyles.inp} placeholder="F.I.SH orqali" placeholderTextColor="#D1D5DB" value={fish} onChangeText={setFish} />

                <Text style={fStyles.lbl}>Passport</Text>
                <TextInput style={fStyles.inp} placeholder="AB1234567" placeholderTextColor="#D1D5DB" value={passport} onChangeText={(v) => setPassport(v.toUpperCase())} autoCapitalize="characters" />

                <Text style={fStyles.lbl}>JSHSHIR</Text>
                <TextInput style={fStyles.inp} placeholder="JSHSHIR orqali" placeholderTextColor="#D1D5DB" value={jshshir} onChangeText={(v) => setJshshir(v.replace(/\D/g, '').slice(0, 14))} keyboardType="numeric" />

                <Text style={fStyles.lbl}>Telefon raqam:</Text>
                <TextInput style={fStyles.inp} placeholder="+998" placeholderTextColor="#D1D5DB" value={phone} onChangeText={(v) => setPhone(fmtPhone(v))} keyboardType="phone-pad" />

                <Text style={fStyles.lbl}>Holat</Text>
                <TouchableOpacity style={fStyles.dropdown} onPress={() => setShowStatusList(!showStatusList)}>
                  <Text style={[fStyles.dropdownTxt, !holat && { color: '#D1D5DB' }]}>{activeStatus.label}</Text>
                  <Ionicons name="chevron-down" size={18} color={C.textSub} />
                </TouchableOpacity>

                {showStatusList && (
                  <View style={fStyles.statusList}>
                    {STATUS_OPTIONS.map(opt => (
                      <TouchableOpacity
                        key={opt.value}
                        style={fStyles.statusItem}
                        onPress={() => { setHolat(opt.value); setShowStatusList(false); }}
                      >
                        <Text style={[fStyles.statusItemTxt, holat === opt.value && { color: C.blue, fontWeight: '700' }]}>{opt.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                <Text style={fStyles.lbl}>Sanadan</Text>
                <View style={fStyles.inpWithIcon}>
                  <TextInput style={fStyles.inpFlex} placeholder="kk-oo-yyyy" placeholderTextColor="#D1D5DB" value={sanadan} onChangeText={(v) => setSanadan(fmtDate(v))} keyboardType="numeric" maxLength={10} />
                  <Ionicons name="calendar-outline" size={20} color={C.textSub} />
                </View>

                <Text style={fStyles.lbl}>Sanagacha</Text>
                <View style={fStyles.inpWithIcon}>
                  <TextInput style={fStyles.inpFlex} placeholder="kk-oo-yyyy" placeholderTextColor="#D1D5DB" value={sanagacha} onChangeText={(v) => setSanagacha(fmtDate(v))} keyboardType="numeric" maxLength={10} />
                  <Ionicons name="calendar-outline" size={20} color={C.textSub} />
                </View>

                <Text style={fStyles.lbl}>Summadan</Text>
                <TextInput style={fStyles.inp} placeholder="0" placeholderTextColor="#D1D5DB" value={summadan} onChangeText={(v) => setSummadan(fmtMoney(v))} keyboardType="numeric" />

                <Text style={fStyles.lbl}>Summagacha</Text>
                <TextInput style={fStyles.inp} placeholder="0" placeholderTextColor="#D1D5DB" value={summagacha} onChangeText={(v) => setSummagacha(fmtMoney(v))} keyboardType="numeric" />
              </View>
            </ScrollView>
            <View style={fStyles.btns}>
              <TouchableOpacity style={fStyles.clearBtn} onPress={handleClear}>
                <Text style={fStyles.clearTxt}>Tozalash</Text>
              </TouchableOpacity>
              <TouchableOpacity style={fStyles.applyBtn} onPress={handleApply}>
                <Text style={fStyles.applyTxt}>Izlash</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}


const fStyles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: C.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '92%' },
  handle: { width: 40, height: 4, backgroundColor: '#E5E7EB', borderRadius: 2, alignSelf: 'center', marginTop: 10 },
  hdr: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  title: { flex: 1, fontSize: 20, fontWeight: '700', color: C.primary },
  closeBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  form: { paddingHorizontal: 20, paddingBottom: 20 },
  lbl: { fontSize: 13, fontWeight: '600', color: C.text, marginTop: 15, marginBottom: 5 },
  inp: { height: 48, borderWidth: 1, borderColor: C.border, borderRadius: 12, paddingHorizontal: 15, fontSize: 15, color: C.text, backgroundColor: '#FAFAFA' },
  inpWithIcon: { height: 48, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: C.border, borderRadius: 12, paddingHorizontal: 15, backgroundColor: '#FAFAFA' },
  inpFlex: { flex: 1, height: 48, fontSize: 15, color: C.text },
  dropdown: { height: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: C.border, borderRadius: 12, paddingHorizontal: 15, backgroundColor: '#FAFAFA' },
  dropdownTxt: { fontSize: 15, color: C.text },
  statusList: { marginTop: 5, borderWidth: 1, borderColor: C.border, borderRadius: 12, backgroundColor: '#fff', overflow: 'hidden' },
  statusItem: { paddingVertical: 12, paddingHorizontal: 15, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  statusItemTxt: { fontSize: 14, color: C.text },
  btns: { flexDirection: 'row', gap: 12, padding: 20, borderTopWidth: 1, borderTopColor: '#F3F4F6', backgroundColor: '#fff' },
  clearBtn: { flex: 1, height: 50, borderRadius: 12, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  clearTxt: { fontSize: 16, fontWeight: '600', color: '#9CA3AF' },
  applyBtn: { flex: 2, height: 50, borderRadius: 12, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' },
  applyTxt: { fontSize: 16, fontWeight: '700', color: '#fff' },
});

function AppRow({ item, index, expanded, onToggle, onView }) {
  return (
    <View style={styles.rowWrapper}>
      <View style={styles.rowMain}>
        <TouchableOpacity style={styles.rowToggle} onPress={onToggle} activeOpacity={0.7}>
          <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={15} color={C.textSub} />
        </TouchableOpacity>
        <Text style={styles.rowNum}>{index}</Text>
        <View style={styles.rowContent}>
          <Text style={styles.rowName} numberOfLines={1} ellipsizeMode="tail">
            {item.fullName}
          </Text>
          <StatusBadge status={item.status} label={item.statusLabel} compact />
          {item.note ? (
            <Text style={styles.rowNote} numberOfLines={1}>Izoh: {item.note}</Text>
          ) : null}
        </View>
        <TouchableOpacity style={styles.eyeBtn} onPress={() => onView(item)}>
          <Ionicons name="eye-outline" size={18} color={C.blue} />
        </TouchableOpacity>
      </View>

      {expanded && (
        <View style={styles.rowExpanded}>
          <View style={styles.expandRow}>
            <Text style={styles.expandLabel}>Mahsulot nomi</Text>
            <Text style={styles.expandValue}>{item.productName || '—'}</Text>
          </View>
          <View style={styles.expandRow}>
            <Text style={styles.expandLabel}>Summasi</Text>
            <Text style={styles.expandValue}>
              {item.productSum ? `${item.productSum.toLocaleString('ru-RU')} so'm` : '—'}
            </Text>
          </View>
          <View style={styles.expandRow}>
            <Text style={styles.expandLabel}>Yaratilgan vaqti</Text>
            <Text style={styles.expandValue}>{item.createdAt}</Text>
          </View>
          <View style={styles.expandRow}>
            <Text style={styles.expandLabel}>Pasport seriyasi</Text>
            <Text style={styles.expandValue}>{item.passportSeries} {item.passportNumber}</Text>
          </View>
        </View>
      )}
    </View>
  );
}

// No static PER_PAGE

export default function ArizalarScreen() {
  const { user, isAuthLoading } = useAppContext() as any;
  const [credits, setCredits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [expandedId, setExpandedId] = useState(null);
  const [showPerPageMenu, setShowPerPageMenu] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [showKalkulyator, setShowKalkulyator] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [activeFilter, setActiveFilter] = useState(null);
  const [selectedApp, setSelectedApp] = useState(null);

  async function fetchCredits(page = 1, filter: any = null) {
    if (isAuthLoading) return; // Wait until auth state is determined

    try {
      setError(null);

      if (!user?.username || !user?.ican_pass) {
        setError('Foydalanuvchi ma\'lumotlari topilmadi. Qayta login qiling.');
        setLoading(false);
        setRefreshing(false);
        return;
      }

      const params = new URLSearchParams({ page: String(page), 'page-size': String(perPage) });
      if (filter?.passport) params.append('filter[passport]', filter.passport.replace(/\s/g, ''));
      if (filter?.jshshir) params.append('filter[pinfl]', filter.jshshir);
      if (filter?.fish) params.append('filter[full_name]', filter.fish);
      if (filter?.phone) params.append('filter[phone]', filter.phone.replace(/\D/g, ''));
      if (filter?.holat) params.append('filter[status]', filter.holat);
      if (filter?.sanadan) params.append('filter[date_from]', filter.sanadan);
      if (filter?.sanagacha) params.append('filter[date_to]', filter.sanagacha);
      if (filter?.summadan) params.append('filter[amount_from]', filter.summadan.replace(/\s/g, ''));
      if (filter?.summagacha) params.append('filter[amount_to]', filter.summagacha.replace(/\s/g, ''));

      const resp = await fetch(
        `${BACKEND_URL}/external/ican/ican-credits?${params.toString()}`,
        {
          headers: {
            'X-Ican-User': user.username,
            'X-Ican-Pass': user.ican_pass,
            'Accept': 'application/json',
          },
        }
      );

      const data = await resp.json();

      if (!resp.ok) {
        throw new Error(data.detail || `Server xatosi: ${resp.status}`);
      }

      setCredits(data.data || []);
      setTotalPages(data.meta?.last_page || 1);
      setTotalItems(data.meta?.total || 0);
      setCurrentPage(data.meta?.current_page || 1);
    } catch (e: any) {
      setError(e.message || 'Tarmoq xatosi. Internet ulanishini tekshiring.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    if (!isAuthLoading && user) {
      fetchCredits(1, activeFilter);
    }
  }, [user, isAuthLoading, perPage]);

  function handleRefresh() {
    setRefreshing(true);
    setCurrentPage(1);
    fetchCredits(1, activeFilter);
  }

  function handlePageChange(page: number) {
    setCurrentPage(page);
    fetchCredits(page, activeFilter);
  }

  function handlePerPageChange(size: number) {
    setPerPage(size);
    setCurrentPage(1);
    setShowPerPageMenu(false);
  }

  function handleApplyFilter(f) {
    setActiveFilter(f);
    setCurrentPage(1);
    setLoading(true);
    fetchCredits(1, f);
  }

  function handleViewApp(app: any) {
    setSelectedApp(app);
    setShowDetail(true);
  }

  function handleToggle(id: any) {
    setExpandedId((prev: any) => (prev === id ? null : id));
  }

  const filterCount = activeFilter ? Object.values(activeFilter).filter(Boolean).length : 0;

  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    const maxVisible = 7; // Increased for better UX
    let start = Math.max(1, currentPage - 3);
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start < maxVisible - 1) start = Math.max(1, end - maxVisible + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }, [currentPage, totalPages]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Arizalar</Text>
        <TouchableOpacity style={styles.headerRight} onPress={() => setShowKalkulyator(true)}>
          <Ionicons name="calculator-outline" size={24} color={C.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.toolbar}>
        <TouchableOpacity style={[styles.filterBtn, filterCount > 0 && { borderColor: C.primary, backgroundColor: C.primary }]} onPress={() => setShowFilter(true)}>
          <Ionicons name="filter-outline" size={20} color={filterCount > 0 ? '#fff' : C.textSub} />
          {filterCount > 0 && (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeTxt}>{filterCount}</Text>
            </View>
          )}
        </TouchableOpacity>
        <TouchableOpacity style={styles.createBtn} onPress={() => setShowCreate(true)}>
          <Text style={styles.createBtnText}>Ariza yaratish</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tableContainer}>
        <View style={styles.tableHeader}>
          <View style={{ width: 28 }} />
          <Text style={[styles.thCell, { width: 22, textAlign: 'center' }]}>№</Text>
          <Text style={[styles.thCell, { flex: 1 }]}>TO'LIQ ISMI / HOLATI</Text>
          <View style={{ width: 34 }} />
        </View>

        {loading && !refreshing ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText}>Yuklanmoqda...</Text>
          </View>
        ) : error ? (
          <View style={styles.emptyWrap}>
            <Ionicons name="alert-circle-outline" size={48} color="#DC2626" />
            <Text style={[styles.emptyText, { color: C.red }]}>{error}</Text>
            <TouchableOpacity onPress={handleRefresh} style={{ marginTop: 8 }}>
              <Text style={{ color: C.blue, fontWeight: '600' }}>Qayta urinish</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={credits}
            keyExtractor={(item) => String(item.id)}
            refreshing={refreshing}
            onRefresh={handleRefresh}
            renderItem={({ item, index }) => (
              <AppRow
                item={item}
                index={(currentPage - 1) * perPage + index + 1}
                expanded={expandedId === item.id}
                onToggle={() => handleToggle(item.id)}
                onView={handleViewApp}
              />
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListEmptyComponent={
              <View style={styles.emptyWrap}>
                <Ionicons name="document-outline" size={48} color="#D1D5DB" />
                <Text style={styles.emptyText}>Arizalar mavjud emas</Text>
              </View>
            }
          />
        )}
      </View>

      {totalPages > 1 && (
        <View style={styles.pagination}>
          <TouchableOpacity
            style={styles.perPageBadge}
            onPress={() => setShowPerPageMenu(!showPerPageMenu)}
          >
            <Text style={styles.perPageText}>{perPage}</Text>
            <Ionicons name={showPerPageMenu ? "chevron-up" : "chevron-down"} size={12} color={C.textSub} />
          </TouchableOpacity>

          <View style={styles.totalInfo}>
            <Text style={styles.totalInfoTxt}>Jami: {totalItems}</Text>
          </View>

          {showPerPageMenu && (
            <View style={styles.perPageMenu}>
              {[10, 20, 50, 100, 200].map(size => (
                <TouchableOpacity
                  key={size}
                  style={styles.perPageMenuItem}
                  onPress={() => handlePerPageChange(size)}
                >
                  <Text style={[styles.perPageMenuText, perPage === size && styles.perPageMenuTextActive]}>
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {pageNumbers[0] > 1 && (
            <>
              <TouchableOpacity style={styles.pageBtn} onPress={() => handlePageChange(1)}>
                <Text style={styles.pageBtnText}>1</Text>
              </TouchableOpacity>
              {pageNumbers[0] > 2 && <Text style={styles.dots}>...</Text>}
            </>
          )}

          {pageNumbers.map((page) => (
            <TouchableOpacity
              key={page}
              style={[styles.pageBtn, currentPage === page && styles.pageBtnActive]}
              onPress={() => handlePageChange(page)}
            >
              <Text style={[styles.pageBtnText, currentPage === page && styles.pageBtnTextActive]}>
                {page}
              </Text>
            </TouchableOpacity>
          ))}

          {pageNumbers[pageNumbers.length - 1] < totalPages && (
            <>
              {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && <Text style={styles.dots}>...</Text>}
              <TouchableOpacity style={styles.pageBtn} onPress={() => handlePageChange(totalPages)}>
                <Text style={styles.pageBtnText}>{totalPages}</Text>
              </TouchableOpacity>
            </>
          )}

          <TouchableOpacity
            style={styles.pageNextBtn}
            onPress={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            <Ionicons name="chevron-forward" size={18} color={currentPage === totalPages ? '#D1D5DB' : C.textSub} />
          </TouchableOpacity>
        </View>
      )}

      <CreateArizaModal visible={showCreate} onClose={() => setShowCreate(false)} />
      <KalkulyatorModal visible={showKalkulyator} onClose={() => setShowKalkulyator(false)} />
      <ArizaFilterModal
        visible={showFilter}
        onClose={() => setShowFilter(false)}
        onApply={(f) => handleApplyFilter(f)}
        initial={activeFilter}
      />

      {selectedApp && (
        <DetailModal
          visible={showDetail}
          app={credits.find((a: any) => a.id === selectedApp.id) || selectedApp}
          onClose={() => { setShowDetail(false); setSelectedApp(null); }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: C.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: C.card,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: C.primary },
  headerRight: { padding: 4 },

  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: C.card,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    gap: 10,
  },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9FAFB',
    position: 'relative',
  },
  filterBadge: { position: 'absolute', top: -5, right: -5, width: 16, height: 16, borderRadius: 8, backgroundColor: C.blue, alignItems: 'center', justifyContent: 'center' },
  filterBadgeTxt: { fontSize: 9, color: '#fff', fontWeight: '700' },
  createBtn: {
    flex: 1,
    backgroundColor: C.primary,
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: 'center',
  },
  createBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },

  tableContainer: {
    flex: 1,
    backgroundColor: C.card,
    margin: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.border,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingVertical: 10,
    paddingHorizontal: 10,
    gap: 6,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  thCell: { fontSize: 12, fontWeight: '700', color: C.textSub, textTransform: 'uppercase' },

  rowWrapper: { backgroundColor: C.card },
  rowMain: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    gap: 6,
  },
  rowToggle: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  rowNum: { fontSize: 13, fontWeight: '700', color: C.textSub, width: 22, textAlign: 'center' },
  rowContent: { flex: 1, minWidth: 0 },
  rowName: { fontSize: 13, fontWeight: '700', color: C.text, marginBottom: 3 },
  rowNote: { fontSize: 11, color: C.textSub, marginTop: 2 },
  eyeBtn: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: C.blueBg,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  rowExpanded: {
    backgroundColor: '#FAFBFD',
    paddingHorizontal: 54,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  expandRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  expandLabel: { fontSize: 12, color: C.textSub, flex: 1 },
  expandValue: { fontSize: 12, color: C.text, fontWeight: '500', flex: 1, textAlign: 'right' },
  separator: { height: 1, backgroundColor: C.border, marginHorizontal: 12 },

  emptyWrap: { alignItems: 'center', paddingVertical: 40, gap: 8 },
  emptyText: { fontSize: 14, color: C.textSub },

  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: C.card,
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingRight: 4,
    gap: 4,
  },
  totalInfo: { marginLeft: 4, marginRight: 'auto' },
  totalInfoTxt: { fontSize: 11, fontWeight: '600', color: C.textSub },
  dots: { color: C.textSub, paddingHorizontal: 2 },
  perPageBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
    gap: 4,
  },
  perPageText: { fontSize: 13, color: C.textSub },
  perPageMenu: {
    position: 'absolute',
    bottom: 50,
    left: 14,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: C.border,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    zIndex: 1000,
    minWidth: 60,
  },
  perPageMenuItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  perPageMenuText: { fontSize: 13, color: C.textSub },
  perPageMenuTextActive: { color: C.blue, fontWeight: '700' },
  pageBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: C.border,
  },
  pageBtnActive: { backgroundColor: C.blue, borderColor: C.blue },
  pageBtnText: { fontSize: 13, color: C.textSub, fontWeight: '500' },
  pageBtnTextActive: { color: '#fff', fontWeight: '700' },
  pageNextBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: C.border,
    marginLeft: 'auto',
  },
});

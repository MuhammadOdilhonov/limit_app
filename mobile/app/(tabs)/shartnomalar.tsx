import { BACKEND_URL, TARIFS, useAppContext } from '@/context/AppContext';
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
  greenBg: '#DCFCE7',
  red: '#DC2626',
};

function fmtDateS(v: string) {
  const n = v.replace(/\D/g, '').slice(0, 8);
  if (n.length <= 2) return n;
  if (n.length <= 4) return `${n.slice(0, 2)}.${n.slice(2)}`;
  return `${n.slice(0, 2)}.${n.slice(2, 4)}.${n.slice(4)}`;
}
function fmtMoneyS(v: string) {
  return v.replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function ShartnomaFilterModal({ visible, onClose, onApply, initial = null }) {
  const [fish, setFish] = useState(initial?.fish || '');
  const [passport, setPassport] = useState(initial?.passport || '');
  const [contractId, setContractId] = useState(initial?.contractId || '');
  const [phone, setPhone] = useState(initial?.phone || '');
  const [sanadan, setSanadan] = useState(initial?.sanadan || '');
  const [sanagacha, setSanagacha] = useState(initial?.sanagacha || '');
  const [summadan, setSummadan] = useState(initial?.summadan || '');
  const [summagacha, setSummagacha] = useState(initial?.summagacha || '');

  function handleApply() {
    onApply({ fish, passport, contractId, phone, sanadan, sanagacha, summadan, summagacha });
    onClose();
  }
  function handleClear() {
    setFish(''); setPassport(''); setContractId(''); setPhone('');
    setSanadan(''); setSanagacha(''); setSummadan(''); setSummagacha('');
    onApply(null);
    onClose();
  }

  return (
    <Modal visible={visible} animationType="slide" transparent statusBarTranslucent>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={sf.overlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
          <View style={sf.sheet}>
            <View style={sf.handle} />
            <View style={sf.hdr}>
              <Text style={sf.title}>Filter</Text>
              <TouchableOpacity onPress={onClose} style={sf.closeBtn}>
                <Ionicons name="close" size={24} color={C.text} />
              </TouchableOpacity>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={sf.form}>
                <Text style={sf.lbl}>F.I.SH</Text>
                <TextInput style={sf.inp} placeholder="F.I.SH orqali" placeholderTextColor="#D1D5DB" value={fish} onChangeText={setFish} />

                <Text style={sf.lbl}>Passport</Text>
                <TextInput style={sf.inp} placeholder="AB1234567" placeholderTextColor="#D1D5DB" value={passport} onChangeText={(v) => setPassport(v.toUpperCase())} autoCapitalize="characters" />

                <Text style={sf.lbl}>Shartnoma raqami</Text>
                <TextInput style={sf.inp} placeholder="Shartnoma raqami orqali" placeholderTextColor="#D1D5DB" value={contractId} onChangeText={setContractId} />

                <Text style={sf.lbl}>Telefon raqam:</Text>
                <TextInput style={sf.inp} placeholder="+998" placeholderTextColor="#D1D5DB" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

                <Text style={sf.lbl}>Sanadan</Text>
                <View style={sf.inpWithIcon}>
                  <TextInput style={sf.inpFlex} placeholder="kk-oo-yyyy" placeholderTextColor="#D1D5DB" value={sanadan} onChangeText={(v) => setSanadan(fmtDateS(v))} keyboardType="numeric" maxLength={10} />
                  <Ionicons name="calendar-outline" size={20} color={C.textSub} />
                </View>

                <Text style={sf.lbl}>Sanagacha</Text>
                <View style={sf.inpWithIcon}>
                  <TextInput style={sf.inpFlex} placeholder="kk-oo-yyyy" placeholderTextColor="#D1D5DB" value={sanagacha} onChangeText={(v) => setSanagacha(fmtDateS(v))} keyboardType="numeric" maxLength={10} />
                  <Ionicons name="calendar-outline" size={20} color={C.textSub} />
                </View>

                <Text style={sf.lbl}>Summadan</Text>
                <TextInput style={sf.inp} placeholder="0" placeholderTextColor="#D1D5DB" value={summadan} onChangeText={(v) => setSummadan(fmtMoneyS(v))} keyboardType="numeric" />

                <Text style={sf.lbl}>Summagacha</Text>
                <TextInput style={sf.inp} placeholder="0" placeholderTextColor="#D1D5DB" value={summagacha} onChangeText={(v) => setSummagacha(fmtMoneyS(v))} keyboardType="numeric" />
              </View>
            </ScrollView>
            <View style={sf.btns}>
              <TouchableOpacity style={sf.clearBtn} onPress={handleClear}>
                <Text style={sf.clearTxt}>Tozalash</Text>
              </TouchableOpacity>
              <TouchableOpacity style={sf.applyBtn} onPress={handleApply}>
                <Text style={sf.applyTxt}>Izlash</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const sf = StyleSheet.create({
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
  btns: { flexDirection: 'row', gap: 12, padding: 20, borderTopWidth: 1, borderTopColor: '#F3F4F6', backgroundColor: '#fff' },
  clearBtn: { flex: 1, height: 50, borderRadius: 12, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  clearTxt: { fontSize: 16, fontWeight: '600', color: '#9CA3AF' },
  applyBtn: { flex: 2, height: 50, borderRadius: 12, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' },
  applyTxt: { fontSize: 16, fontWeight: '700', color: '#fff' },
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
  dots: { color: C.textSub, paddingHorizontal: 4, fontSize: 13 },
});

function ContractCard({ item, onView }) {
  const tarif = TARIFS.find((t) => t.id === item.tarif);
  const monthly = item.paymentPeriod > 0
    ? Math.round((item.productSum - item.initialPayment) / item.paymentPeriod)
    : 0;

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardHeaderLeft}>
          <Text style={styles.contractNum}>Shartnoma #{item.contractNumber}</Text>
          <Text style={styles.cardName}>{item.fullName}</Text>
        </View>
        <TouchableOpacity style={styles.eyeBtn} onPress={() => onView(item)}>
          <Ionicons name="eye-outline" size={18} color={C.blue} />
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      <View style={styles.infoGrid}>
        <View style={styles.infoCell}>
          <Text style={styles.infoLabel}>Mahsulot</Text>
          <Text style={styles.infoValue}>{item.productName}</Text>
        </View>
        <View style={styles.infoCell}>
          <Text style={styles.infoLabel}>Tarif</Text>
          <Text style={styles.infoValue}>{tarif ? tarif.label : item.tarif}</Text>
        </View>
        <View style={styles.infoCell}>
          <Text style={styles.infoLabel}>Summa</Text>
          <Text style={styles.infoValue}>{item.productSum.toLocaleString('ru-RU')} so'm</Text>
        </View>
        <View style={styles.infoCell}>
          <Text style={styles.infoLabel}>Oylik to'lov</Text>
          <Text style={[styles.infoValue, { color: C.blue }]}>{monthly.toLocaleString('ru-RU')} so'm</Text>
        </View>
        <View style={styles.infoCell}>
          <Text style={styles.infoLabel}>To'lov muddati</Text>
          <Text style={styles.infoValue}>{item.paymentPeriod} oy</Text>
        </View>
        <View style={styles.infoCell}>
          <Text style={styles.infoLabel}>Boshlang'ich to'lov</Text>
          <Text style={styles.infoValue}>{item.initialPayment.toLocaleString('ru-RU')} so'm</Text>
        </View>
      </View>

      <View style={styles.statusRow}>
        <View style={styles.activeBadge}>
          <View style={styles.activeDot} />
          <Text style={styles.activeText}>Faol shartnoma</Text>
        </View>
        <Text style={styles.dateText}>{item.createdAt}</Text>
      </View>
    </View>
  );
}

import DetailModal from '@/components/DetailModal';
import KalkulyatorModal from '@/components/KalkulyatorModal';

export default function ShartnomalarScreen() {
  const { user, isAuthLoading } = useAppContext() as any;
  const [credits, setCredits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(20);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [showDetail, setShowDetail] = useState(false);
  const [showKalkulyator, setShowKalkulyator] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [activeFilter, setActiveFilter] = useState(null);
  const [selectedApp, setSelectedApp] = useState(null);
  const [showPerPageMenu, setShowPerPageMenu] = useState(false);

  async function fetchContracts(page = 1, filter: any = null) {
    if (isAuthLoading) return;
    try {
      setLoading(true);
      setError(null);

      if (!user?.username || !user?.ican_pass) {
        setError('Login ma\'lumotlari topilmadi.');
        setLoading(false);
        return;
      }

      const params = new URLSearchParams({
        page: String(page),
        'page-size': String(perPage),
        'filter[status]': 'tasdiqlandi'
      });

      if (filter) {
        if (filter.passport) params.append('filter[passport]', filter.passport.replace(/\s/g, ''));
        if (filter.contractId) params.append('filter[contract_id]', filter.contractId);
        if (filter.fish) params.append('filter[full_name]', filter.fish);
        if (filter.phone) params.append('filter[phone]', filter.phone.replace(/\D/g, ''));
        if (filter.sanadan) params.append('filter[date_from]', filter.sanadan);
        if (filter.sanagacha) params.append('filter[date_to]', filter.sanagacha);
        if (filter.summadan) params.append('filter[amount_from]', filter.summadan.replace(/\s/g, ''));
        if (filter.summagacha) params.append('filter[amount_to]', filter.summagacha.replace(/\s/g, ''));
      }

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
      if (!resp.ok) throw new Error(data.detail || 'Server xatosi');

      setCredits(data.data || []);
      setTotalPages(data.meta?.last_page || 1);
      setTotalItems(data.meta?.total || 0);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    if (!isAuthLoading && user) {
      fetchContracts(1, activeFilter);
    }
  }, [user, isAuthLoading, perPage]);

  function handleRefresh() {
    setRefreshing(true);
    fetchContracts(1, activeFilter);
  }

  function handlePageChange(page: number) {
    setCurrentPage(page);
    fetchContracts(page, activeFilter);
  }

  function handlePerPageChange(size: number) {
    setPerPage(size);
    setCurrentPage(1);
    setShowPerPageMenu(false);
  }

  function handleApplyFilter(f: any) {
    setActiveFilter(f);
    setCurrentPage(1);
    fetchContracts(1, f);
  }

  const filterCount = activeFilter ? Object.values(activeFilter).filter(Boolean).length : 0;

  const pageNumbers = useMemo(() => {
    const pages = [];
    const maxVisible = 7;
    let start = Math.max(1, currentPage - 3);
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start < maxVisible - 1) start = Math.max(1, end - maxVisible + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }, [currentPage, totalPages]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Shartnomalar</Text>
        <TouchableOpacity onPress={() => setShowKalkulyator(true)} style={styles.headerBtn}>
          <Ionicons name="calculator-outline" size={24} color={C.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.toolbar}>
        <TouchableOpacity
          style={[styles.filterBtn, filterCount > 0 && { borderColor: C.blue, backgroundColor: C.blueBg }]}
          onPress={() => setShowFilter(true)}
        >
          <Ionicons name="filter-outline" size={20} color={filterCount > 0 ? C.blue : C.textSub} />
          {filterCount > 0 && (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeTxt}>{filterCount}</Text>
            </View>
          )}
        </TouchableOpacity>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>Jami: {totalItems} ta</Text>
        </View>
      </View>

      {loading && !refreshing ? (
        <View style={styles.loadingWrap}>
          <Text style={styles.loadingText}>Yuklanmoqda...</Text>
        </View>
      ) : error ? (
        <View style={styles.emptyWrap}>
          <Ionicons name="alert-circle-outline" size={56} color={C.red} />
          <Text style={[styles.emptyTitle, { color: C.red }]}>{error}</Text>
          <TouchableOpacity onPress={handleRefresh} style={styles.retryBtn}>
            <Text style={styles.retryTxt}>Qayta urinish</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={credits}
          keyExtractor={(item) => String(item.id)}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          renderItem={({ item }) => (
            <ContractCard item={item} onView={(app) => { setSelectedApp(app); setShowDetail(true); }} />
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Ionicons name="document-text-outline" size={56} color="#D1D5DB" />
              <Text style={styles.emptyTitle}>Shartnomalar mavjud emas</Text>
              <Text style={styles.emptySubtitle}>Tasdiqlangan arizalar bu yerda ko'rinadi</Text>
            </View>
          }
        />
      )}

      {totalPages > 1 && (
        <View style={styles.pagination}>
          <TouchableOpacity
            style={styles.perPageBadge}
            onPress={() => setShowPerPageMenu(!showPerPageMenu)}
          >
            <Text style={styles.perPageText}>{perPage}</Text>
            <Ionicons name={showPerPageMenu ? "chevron-up" : "chevron-down"} size={12} color={C.textSub} />
          </TouchableOpacity>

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
              {pageNumbers[0] > 2 && <Text style={sf.dots}>...</Text>}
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
              {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && <Text style={sf.dots}>...</Text>}
              <TouchableOpacity style={styles.pageBtn} onPress={() => handlePageChange(totalPages)}>
                <Text style={styles.pageBtnText}>{totalPages}</Text>
              </TouchableOpacity>
            </>
          )}

          <TouchableOpacity
            style={sf.pageNextBtn}
            onPress={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            <Ionicons name="chevron-forward" size={18} color={currentPage === totalPages ? '#D1D5DB' : C.textSub} />
          </TouchableOpacity>
        </View>
      )}

      <DetailModal
        visible={showDetail}
        app={selectedApp}
        onClose={() => { setShowDetail(false); setSelectedApp(null); }}
      />
      <KalkulyatorModal visible={showKalkulyator} onClose={() => setShowKalkulyator(false)} />
      <ShartnomaFilterModal
        visible={showFilter}
        onClose={() => setShowFilter(false)}
        onApply={handleApplyFilter}
        initial={activeFilter}
      />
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
  headerBtn: { padding: 4 },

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
  countBadge: { backgroundColor: C.blueBg, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  countText: { fontSize: 13, color: C.blue, fontWeight: '600' },

  loadingWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { marginTop: 10, color: C.textSub },

  listContent: { padding: 12, paddingBottom: 20 },
  card: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: C.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  cardHeaderLeft: { flex: 1 },
  contractNum: { fontSize: 12, color: C.blue, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 },
  cardName: { fontSize: 15, fontWeight: '700', color: C.text, lineHeight: 20 },
  eyeBtn: { width: 36, height: 36, borderRadius: 10, backgroundColor: C.blueBg, alignItems: 'center', justifyContent: 'center' },

  divider: { height: 1, backgroundColor: '#F3F4F6', marginBottom: 12 },

  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  infoCell: { width: '47%' },
  infoLabel: { fontSize: 11, color: C.textSub, marginBottom: 4 },
  infoValue: { fontSize: 13, fontWeight: '600', color: C.text },

  statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  activeBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.greenBg, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  activeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.green, marginRight: 6 },
  activeText: { fontSize: 11, color: C.green, fontWeight: '700' },
  dateText: { fontSize: 11, color: C.textSub },

  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 60, paddingHorizontal: 40 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: C.text, marginTop: 16, textAlign: 'center' },
  emptySubtitle: { fontSize: 14, color: C.textSub, marginTop: 8, textAlign: 'center', lineHeight: 20 },
  retryBtn: { marginTop: 20, backgroundColor: C.blue, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  retryTxt: { color: '#fff', fontWeight: '600' },

  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: C.card,
    borderTopWidth: 1,
    borderTopColor: C.border,
    gap: 6,
  },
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
  perPageMenu: { position: 'absolute', bottom: 50, left: 14, backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: C.border, elevation: 5, zIndex: 1000, minWidth: 60 },
  perPageMenuItem: { paddingVertical: 8, paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  perPageMenuText: { fontSize: 13, color: C.textSub },
  perPageMenuTextActive: { color: C.blue, fontWeight: '700' },
  pageBtn: { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.border },
  pageBtnActive: { backgroundColor: C.blue, borderColor: C.blue },
  pageBtnText: { fontSize: 13, color: C.textSub, fontWeight: '500' },
  pageBtnTextActive: { color: '#fff', fontWeight: '700' },
});

import CreateArizaModal from '@/components/CreateArizaModal';
import DetailModal from '@/components/DetailModal';
import KalkulyatorModal from '@/components/KalkulyatorModal';
import StatusBadge from '@/components/StatusBadge';
import { useAppContext } from '@/context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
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
  { label: 'Tekshiruv jarayonida', value: 'tekshiruv' },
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
                <Ionicons name="close" size={22} color={C.text} />
              </TouchableOpacity>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled" style={{ flex: 1 }}>
              <View style={fStyles.form}>
                <Text style={fStyles.lbl}>F.I.SH.</Text>
                <TextInput style={fStyles.inp} placeholder="To'liq ism sharif" placeholderTextColor="#9CA3AF" value={fish} onChangeText={setFish} />
                <Text style={fStyles.lbl}>Passport seriya raqami</Text>
                <TextInput style={fStyles.inp} placeholder="AA1234567" placeholderTextColor="#9CA3AF" value={passport} onChangeText={(v) => setPassport(v.toUpperCase())} autoCapitalize="characters" />
                <Text style={fStyles.lbl}>JSHSHIR</Text>
                <TextInput style={fStyles.inp} placeholder="14 xonali raqam" placeholderTextColor="#9CA3AF" value={jshshir} onChangeText={(v) => setJshshir(v.replace(/\D/g, '').slice(0, 14))} keyboardType="numeric" />
                <Text style={fStyles.lbl}>Telefon raqami</Text>
                <TextInput style={fStyles.inp} placeholder="+998 (99) 999 99 99" placeholderTextColor="#9CA3AF" value={phone} onChangeText={(v) => setPhone(fmtPhone(v))} keyboardType="phone-pad" />
                <Text style={fStyles.lbl}>Holat</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={fStyles.chips}>
                    {STATUS_OPTIONS.map((opt) => (
                      <TouchableOpacity key={opt.value} style={[fStyles.chip, holat === opt.value && fStyles.chipActive]} onPress={() => setHolat(opt.value)}>
                        <Text style={[fStyles.chipTxt, holat === opt.value && fStyles.chipTxtActive]}>{opt.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </ScrollView>
                <View style={fStyles.row}>
                  <View style={{ flex: 1 }}>
                    <Text style={fStyles.lbl}>Sanadan</Text>
                    <TextInput style={fStyles.inp} placeholder="kk.oo.yyyy" placeholderTextColor="#9CA3AF" value={sanadan} onChangeText={(v) => setSanadan(fmtDate(v))} keyboardType="numeric" maxLength={10} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={fStyles.lbl}>Sanagacha</Text>
                    <TextInput style={fStyles.inp} placeholder="kk.oo.yyyy" placeholderTextColor="#9CA3AF" value={sanagacha} onChangeText={(v) => setSanagacha(fmtDate(v))} keyboardType="numeric" maxLength={10} />
                  </View>
                </View>
                <View style={fStyles.row}>
                  <View style={{ flex: 1 }}>
                    <Text style={fStyles.lbl}>Summadan</Text>
                    <TextInput style={fStyles.inp} placeholder="0" placeholderTextColor="#9CA3AF" value={summadan} onChangeText={(v) => setSummadan(fmtMoney(v))} keyboardType="numeric" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={fStyles.lbl}>Summagacha</Text>
                    <TextInput style={fStyles.inp} placeholder="0" placeholderTextColor="#9CA3AF" value={summagacha} onChangeText={(v) => setSummagacha(fmtMoney(v))} keyboardType="numeric" />
                  </View>
                </View>
              </View>
            </ScrollView>
            <View style={fStyles.btns}>
              <TouchableOpacity style={fStyles.clearBtn} onPress={handleClear}>
                <Text style={fStyles.clearTxt}>Tozalash</Text>
              </TouchableOpacity>
              <TouchableOpacity style={fStyles.applyBtn} onPress={handleApply}>
                <Ionicons name="search" size={16} color="#fff" />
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
  sheet: { backgroundColor: C.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '92%' },
  handle: { width: 40, height: 4, backgroundColor: '#E5E7EB', borderRadius: 2, alignSelf: 'center', marginTop: 10, marginBottom: 2 },
  hdr: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: C.border },
  title: { flex: 1, fontSize: 17, fontWeight: '700', color: C.text },
  closeBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  form: { paddingHorizontal: 16, paddingBottom: 12, gap: 2 },
  lbl: { fontSize: 13, fontWeight: '600', color: C.text, marginTop: 10, marginBottom: 4 },
  inp: { borderWidth: 1, borderColor: C.border, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 14, color: C.text, backgroundColor: '#FAFAFA' },
  row: { flexDirection: 'row', gap: 10 },
  chips: { flexDirection: 'row', gap: 8, paddingVertical: 4 },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: C.border, backgroundColor: '#F9FAFB' },
  chipActive: { backgroundColor: C.primary, borderColor: C.primary },
  chipTxt: { fontSize: 12, color: C.textSub, fontWeight: '500' },
  chipTxtActive: { color: '#fff', fontWeight: '600' },
  btns: { flexDirection: 'row', gap: 10, padding: 16, borderTopWidth: 1, borderTopColor: C.border },
  clearBtn: { flex: 1, paddingVertical: 13, borderRadius: 10, borderWidth: 1, borderColor: C.border, alignItems: 'center' },
  clearTxt: { fontSize: 14, fontWeight: '600', color: C.text },
  applyBtn: { flex: 2, paddingVertical: 13, borderRadius: 10, backgroundColor: C.primary, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 6 },
  applyTxt: { fontSize: 14, fontWeight: '700', color: '#fff' },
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
          <StatusBadge status={item.status} compact />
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

const PER_PAGE = 10;

export default function ArizalarScreen() {
  const { applications } = useAppContext();
  const [expandedId, setExpandedId] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [showKalkulyator, setShowKalkulyator] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [activeFilter, setActiveFilter] = useState(null);
  const [selectedApp, setSelectedApp] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    if (!activeFilter) return applications;
    const f = activeFilter;
    return applications.filter((app) => {
      if (f.fish && !app.fullName.toLowerCase().includes(f.fish.toLowerCase())) return false;
      if (f.passport) {
        const ps = `${app.passportSeries || ''}${app.passportNumber || ''}`.toLowerCase();
        if (!ps.includes(f.passport.toLowerCase().replace(/\s/g, ''))) return false;
      }
      if (f.jshshir && !(app.jshshir || '').includes(f.jshshir)) return false;
      if (f.phone) {
        const pd = f.phone.replace(/\D/g, '');
        if (!(app.phone1 || '').replace(/\D/g, '').includes(pd)) return false;
      }
      if (f.holat && app.status !== f.holat) return false;
      if (f.summadan) { const mn = parseInt(f.summadan.replace(/\s/g, '')); if (!isNaN(mn) && app.productSum < mn) return false; }
      if (f.summagacha) { const mx = parseInt(f.summagacha.replace(/\s/g, '')); if (!isNaN(mx) && app.productSum > mx) return false; }
      if (f.sanadan && f.sanadan.length === 10) {
        const [dd, mm, yy] = f.sanadan.split('.');
        const fd = new Date(`${yy}-${mm}-${dd}`);
        const ad = new Date((app.createdAt || '').split(',')[0].split('.').reverse().join('-'));
        if (!isNaN(fd.getTime()) && !isNaN(ad.getTime()) && ad < fd) return false;
      }
      if (f.sanagacha && f.sanagacha.length === 10) {
        const [dd, mm, yy] = f.sanagacha.split('.');
        const fd = new Date(`${yy}-${mm}-${dd}T23:59:59`);
        const ad = new Date((app.createdAt || '').split(',')[0].split('.').reverse().join('-'));
        if (!isNaN(fd.getTime()) && !isNaN(ad.getTime()) && ad > fd) return false;
      }
      return true;
    });
  }, [applications, activeFilter]);

  const filterCount = activeFilter ? Object.values(activeFilter).filter(Boolean).length : 0;

  const totalPages = Math.ceil(filtered.length / PER_PAGE);

  const pageData = useMemo(() => {
    const start = (currentPage - 1) * PER_PAGE;
    return filtered.slice(start, start + PER_PAGE);
  }, [filtered, currentPage]);

  function handleViewApp(app) {
    setSelectedApp(app);
    setShowDetail(true);
  }

  function handleToggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  const pageNumbers = useMemo(() => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - 2);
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

        <FlatList
          data={pageData}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item, index }) => (
            <AppRow
              item={item}
              index={(currentPage - 1) * PER_PAGE + index + 1}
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
      </View>

      {totalPages > 1 && (
        <View style={styles.pagination}>
          <View style={styles.perPageBadge}>
            <Text style={styles.perPageText}>{PER_PAGE}</Text>
            <Ionicons name="chevron-down" size={12} color={C.textSub} />
          </View>

          {pageNumbers.map((page) => (
            <TouchableOpacity
              key={page}
              style={[styles.pageBtn, currentPage === page && styles.pageBtnActive]}
              onPress={() => setCurrentPage(page)}
            >
              <Text style={[styles.pageBtnText, currentPage === page && styles.pageBtnTextActive]}>
                {page}
              </Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={styles.pageNextBtn}
            onPress={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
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
        onApply={(f) => { setActiveFilter(f); setCurrentPage(1); }}
        initial={activeFilter}
      />

      {selectedApp && (
        <DetailModal
          visible={showDetail}
          app={applications.find((a) => a.id === selectedApp.id) || selectedApp}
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

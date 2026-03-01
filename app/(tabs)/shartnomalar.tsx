import DetailModal from '@/components/DetailModal';
import KalkulyatorModal from '@/components/KalkulyatorModal';
import { TARIFS, useAppContext } from '@/context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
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

function ContractFilterModal({ visible, onClose, onApply }) {
  const [fish, setFish] = useState('');
  const [passport, setPassport] = useState('');
  const [contractId, setContractId] = useState('');
  const [sanadan, setSanadan] = useState('');
  const [sanagacha, setSanagacha] = useState('');
  const [summadan, setSummadan] = useState('');
  const [summagacha, setSummagacha] = useState('');

  function handleApply() {
    onApply({ fish, passport, contractId, sanadan, sanagacha, summadan, summagacha });
    onClose();
  }
  function handleClear() {
    setFish(''); setPassport(''); setContractId('');
    setSanadan(''); setSanagacha(''); setSummadan(''); setSummagacha('');
    onApply(null); onClose();
  }

  return (
    <Modal visible={visible} animationType="slide" transparent statusBarTranslucent>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <TouchableOpacity style={sf.overlay} activeOpacity={1} onPress={onClose}>
          <TouchableOpacity activeOpacity={1} style={sf.sheet}>
            <View style={sf.handle} />
            <View style={sf.hdr}>
              <Text style={sf.title}>Filter</Text>
              <TouchableOpacity onPress={onClose} style={sf.closeBtn}>
                <Ionicons name="close" size={22} color={C.text} />
              </TouchableOpacity>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled" style={{ flex: 1 }}>
              <View style={sf.form}>
                <Text style={sf.lbl}>F.I.SH</Text>
                <TextInput style={sf.inp} placeholder="To'liq ism sharif" placeholderTextColor="#9CA3AF" value={fish} onChangeText={setFish} />
                <Text style={sf.lbl}>Passport seriya va raqami</Text>
                <TextInput style={sf.inp} placeholder="AA1234567" placeholderTextColor="#9CA3AF" value={passport} onChangeText={(v) => setPassport(v.toUpperCase())} autoCapitalize="characters" />
                <Text style={sf.lbl}>Shartnoma ID</Text>
                <TextInput style={sf.inp} placeholder="64189" placeholderTextColor="#9CA3AF" value={contractId} onChangeText={(v) => setContractId(v.replace(/\D/g, ''))} keyboardType="numeric" />
                <View style={sf.row}>
                  <View style={{ flex: 1 }}>
                    <Text style={sf.lbl}>Sanadan</Text>
                    <TextInput style={sf.inp} placeholder="kk.oo.yyyy" placeholderTextColor="#9CA3AF" value={sanadan} onChangeText={(v) => setSanadan(fmtDateS(v))} keyboardType="numeric" maxLength={10} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={sf.lbl}>Sanagacha</Text>
                    <TextInput style={sf.inp} placeholder="kk.oo.yyyy" placeholderTextColor="#9CA3AF" value={sanagacha} onChangeText={(v) => setSanagacha(fmtDateS(v))} keyboardType="numeric" maxLength={10} />
                  </View>
                </View>
                <View style={sf.row}>
                  <View style={{ flex: 1 }}>
                    <Text style={sf.lbl}>Summadan</Text>
                    <TextInput style={sf.inp} placeholder="0" placeholderTextColor="#9CA3AF" value={summadan} onChangeText={(v) => setSummadan(fmtMoneyS(v))} keyboardType="numeric" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={sf.lbl}>Summagacha</Text>
                    <TextInput style={sf.inp} placeholder="0" placeholderTextColor="#9CA3AF" value={summagacha} onChangeText={(v) => setSummagacha(fmtMoneyS(v))} keyboardType="numeric" />
                  </View>
                </View>
              </View>
            </ScrollView>
            <View style={sf.btns}>
              <TouchableOpacity style={sf.clearBtn} onPress={handleClear}>
                <Text style={sf.clearTxt}>Tozalash</Text>
              </TouchableOpacity>
              <TouchableOpacity style={sf.applyBtn} onPress={handleApply}>
                <Ionicons name="search" size={16} color="#fff" />
                <Text style={sf.applyTxt}>Izlash</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const sf = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: C.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '88%' },
  handle: { width: 40, height: 4, backgroundColor: '#E5E7EB', borderRadius: 2, alignSelf: 'center', marginTop: 10, marginBottom: 2 },
  hdr: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: C.border },
  title: { flex: 1, fontSize: 17, fontWeight: '700', color: C.text },
  closeBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  form: { paddingHorizontal: 16, paddingBottom: 12, gap: 2 },
  lbl: { fontSize: 13, fontWeight: '600', color: C.text, marginTop: 10, marginBottom: 4 },
  inp: { borderWidth: 1, borderColor: C.border, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 14, color: C.text, backgroundColor: '#FAFAFA' },
  row: { flexDirection: 'row', gap: 10 },
  btns: { flexDirection: 'row', gap: 10, padding: 16, borderTopWidth: 1, borderTopColor: C.border },
  clearBtn: { flex: 1, paddingVertical: 13, borderRadius: 10, borderWidth: 1, borderColor: C.border, alignItems: 'center' },
  clearTxt: { fontSize: 14, fontWeight: '600', color: C.text },
  applyBtn: { flex: 2, paddingVertical: 13, borderRadius: 10, backgroundColor: C.primary, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 6 },
  applyTxt: { fontSize: 14, fontWeight: '700', color: '#fff' },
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

const PER_PAGE = 10;

export default function ShartnomalarScreen() {
  const { getContractApplications } = useAppContext();
  const [showDetail, setShowDetail] = useState(false);
  const [showKalkulyator, setShowKalkulyator] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [activeFilter, setActiveFilter] = useState(null);
  const [selectedApp, setSelectedApp] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const contracts = getContractApplications();

  const filtered = useMemo(() => {
    if (!activeFilter) return contracts;
    const f = activeFilter;
    return contracts.filter((app) => {
      if (f.fish && !app.fullName.toLowerCase().includes(f.fish.toLowerCase())) return false;
      if (f.passport) {
        const ps = `${app.passportSeries || ''}${app.passportNumber || ''}`.toLowerCase();
        if (!ps.includes(f.passport.toLowerCase().replace(/\s/g, ''))) return false;
      }
      if (f.contractId && app.contractNumber !== parseInt(f.contractId)) return false;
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
  }, [contracts, activeFilter]);

  const filterCount = activeFilter ? Object.values(activeFilter).filter(Boolean).length : 0;
  const totalPages = Math.ceil(filtered.length / PER_PAGE);

  const pageData = useMemo(() => {
    const start = (currentPage - 1) * PER_PAGE;
    return filtered.slice(start, start + PER_PAGE);
  }, [filtered, currentPage]);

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
        <Text style={styles.headerTitle}>Shartnomalar</Text>
        <TouchableOpacity onPress={() => setShowKalkulyator(true)}>
          <Ionicons name="calculator-outline" size={24} color={C.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.toolbar}>
        <TouchableOpacity style={[styles.filterBtn, filterCount > 0 && { borderColor: C.primary, backgroundColor: C.primary }]} onPress={() => setShowFilter(true)}>
          <Ionicons name="filter-outline" size={20} color={filterCount > 0 ? '#fff' : C.textSub} />
        </TouchableOpacity>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>Jami: {filtered.length} ta{filterCount > 0 ? ` (filter)` : ''}</Text>
        </View>
      </View>

      <FlatList
        data={pageData}
        keyExtractor={(item) => String(item.id)}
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
          >
            <Ionicons name="chevron-forward" size={18} color={C.textSub} />
          </TouchableOpacity>
        </View>
      )}

      {selectedApp && (
        <DetailModal
          visible={showDetail}
          app={selectedApp}
          onClose={() => { setShowDetail(false); setSelectedApp(null); }}
        />
      )}
      <KalkulyatorModal visible={showKalkulyator} onClose={() => setShowKalkulyator(false)} />
      <ContractFilterModal
        visible={showFilter}
        onClose={() => setShowFilter(false)}
        onApply={(f) => { setActiveFilter(f); setCurrentPage(1); }}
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
  },
  countBadge: {
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  countText: { fontSize: 13, color: C.blue, fontWeight: '600' },
  listContent: { padding: 12, gap: 12, paddingBottom: 24 },

  card: {
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: C.border,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  cardHeaderLeft: { flex: 1 },
  contractNum: { fontSize: 12, color: C.blue, fontWeight: '600', marginBottom: 2 },
  cardName: { fontSize: 16, fontWeight: '700', color: C.primary },
  eyeBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: C.blueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: { height: 1, backgroundColor: C.border, marginVertical: 10 },
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  infoCell: { width: '48%' },
  infoLabel: { fontSize: 11, color: C.textSub, marginBottom: 2 },
  infoValue: { fontSize: 13, color: C.text, fontWeight: '600' },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.greenBg,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 4,
  },
  activeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.green },
  activeText: { fontSize: 11, color: C.green, fontWeight: '600' },
  dateText: { fontSize: 11, color: C.textSub },

  emptyWrap: { alignItems: 'center', paddingVertical: 60, gap: 8 },
  emptyTitle: { fontSize: 16, fontWeight: '600', color: C.text },
  emptySubtitle: { fontSize: 13, color: C.textSub, textAlign: 'center' },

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

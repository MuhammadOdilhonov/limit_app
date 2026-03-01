import KalkulyatorModal from '@/components/KalkulyatorModal';
import { useAppContext } from '@/context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
  Alert,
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
  redBg: '#FEF2F2',
  orange: '#EA580C',
};

function formatMoney(val) {
  if (!val) return '';
  return val.toString().replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function SearchModal({ visible, onClose, onSearch }) {
  const [fish, setFish] = useState('');
  const [passport, setPassport] = useState('');
  const [jshshir, setJshshir] = useState('');
  const [rassrochkaId, setRassrochkaId] = useState('');

  function handleSearch() {
    onSearch({ fish, passport, jshshir, rassrochkaId });
    onClose();
  }

  function handleClear() {
    setFish('');
    setPassport('');
    setJshshir('');
    setRassrochkaId('');
    onSearch({ fish: '', passport: '', jshshir: '', rassrochkaId: '' });
    onClose();
  }

  return (
    <Modal visible={visible} animationType="slide" transparent statusBarTranslucent>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.searchOverlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
          <View style={styles.searchSheet}>
            <View style={styles.searchHandle} />
            <View style={styles.searchHeader}>
              <Text style={styles.searchTitle}>To'lov qabul qilish — Izlash</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                <Ionicons name="close" size={22} color={C.text} />
              </TouchableOpacity>
            </View>

            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={styles.searchForm}>
                <Text style={styles.fieldLabel}>F.I.SH.</Text>
                <TextInput
                  style={styles.searchInput}
                  placeholder="F.I.SH orqali"
                  placeholderTextColor="#9CA3AF"
                  value={fish}
                  onChangeText={setFish}
                />

                <Text style={styles.fieldLabel}>Passport seriya raqami</Text>
                <TextInput
                  style={styles.searchInput}
                  placeholder="AB1234567"
                  placeholderTextColor="#9CA3AF"
                  value={passport}
                  onChangeText={setPassport}
                  autoCapitalize="characters"
                />

                <Text style={styles.fieldLabel}>JSHSHIR</Text>
                <TextInput
                  style={styles.searchInput}
                  placeholder="JSHSHIR orqali"
                  placeholderTextColor="#9CA3AF"
                  value={jshshir}
                  onChangeText={setJshshir}
                  keyboardType="numeric"
                />

                <Text style={styles.fieldLabel}>Rassrochka ID'si</Text>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Kiriting"
                  placeholderTextColor="#9CA3AF"
                  value={rassrochkaId}
                  onChangeText={setRassrochkaId}
                  keyboardType="numeric"
                />
              </View>
            </ScrollView>

            <View style={styles.searchBtns}>
              <TouchableOpacity style={styles.clearBtn} onPress={handleClear}>
                <Text style={styles.clearBtnText}>Tozalash</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
                <Ionicons name="search" size={16} color="#fff" />
                <Text style={styles.searchBtnText}>Izlash</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const TOLOV_HOLAT = [
  { label: 'Barchasi', value: '' },
  { label: "Muvaffaqiyatli", value: 'ok' },
  { label: 'Bekor qilindi', value: 'cancel' },
];

function fmtDateT(v: string) {
  const n = v.replace(/\D/g, '').slice(0, 8);
  if (n.length <= 2) return n;
  if (n.length <= 4) return `${n.slice(0, 2)}.${n.slice(2)}`;
  return `${n.slice(0, 2)}.${n.slice(2, 4)}.${n.slice(4)}`;
}
function fmtMoneyT(v: string) {
  return v.replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function TolovFilterModal({ visible, onClose, onApply, contracts }) {
  const [fish, setFish] = useState('');
  const [passport, setPassport] = useState('');
  const [holat, setHolat] = useState('');
  const [sanadan, setSanadan] = useState('');
  const [sanagacha, setSanagacha] = useState('');
  const [summadan, setSummadan] = useState('');
  const [summagacha, setSummagacha] = useState('');
  const [rassrochkaId, setRassrochkaId] = useState('');

  function handleApply() {
    onApply({ fish, passport, holat, sanadan, sanagacha, summadan, summagacha, rassrochkaId });
    onClose();
  }
  function handleClear() {
    setFish(''); setPassport(''); setHolat('');
    setSanadan(''); setSanagacha(''); setSummadan(''); setSummagacha(''); setRassrochkaId('');
    onApply(null); onClose();
  }

  return (
    <Modal visible={visible} animationType="slide" transparent statusBarTranslucent>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={tf.overlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
          <View style={tf.sheet}>
            <View style={tf.handle} />
            <View style={tf.hdr}>
              <Text style={tf.title}>To'lovlarni filter</Text>
              <TouchableOpacity onPress={onClose} style={tf.closeBtn}>
                <Ionicons name="close" size={22} color={C.text} />
              </TouchableOpacity>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled" style={{ flex: 1 }}>
              <View style={tf.form}>
                <Text style={tf.lbl}>F.I.SH.</Text>
                <TextInput style={tf.inp} placeholder="To'liq ism sharif" placeholderTextColor="#9CA3AF" value={fish} onChangeText={setFish} />
                <Text style={tf.lbl}>Passport seriya raqami</Text>
                <TextInput style={tf.inp} placeholder="AA1234567" placeholderTextColor="#9CA3AF" value={passport} onChangeText={(v) => setPassport(v.toUpperCase())} autoCapitalize="characters" />
                <Text style={tf.lbl}>Holat</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={tf.chips}>
                    {TOLOV_HOLAT.map((opt) => (
                      <TouchableOpacity key={opt.value} style={[tf.chip, holat === opt.value && tf.chipActive]} onPress={() => setHolat(opt.value)}>
                        <Text style={[tf.chipTxt, holat === opt.value && tf.chipTxtActive]}>{opt.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </ScrollView>
                <View style={tf.row}>
                  <View style={{ flex: 1 }}>
                    <Text style={tf.lbl}>Sanadan</Text>
                    <TextInput style={tf.inp} placeholder="kk.oo.yyyy" placeholderTextColor="#9CA3AF" value={sanadan} onChangeText={(v) => setSanadan(fmtDateT(v))} keyboardType="numeric" maxLength={10} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={tf.lbl}>Sanagacha</Text>
                    <TextInput style={tf.inp} placeholder="kk.oo.yyyy" placeholderTextColor="#9CA3AF" value={sanagacha} onChangeText={(v) => setSanagacha(fmtDateT(v))} keyboardType="numeric" maxLength={10} />
                  </View>
                </View>
                <View style={tf.row}>
                  <View style={{ flex: 1 }}>
                    <Text style={tf.lbl}>Summadan</Text>
                    <TextInput style={tf.inp} placeholder="0" placeholderTextColor="#9CA3AF" value={summadan} onChangeText={(v) => setSummadan(fmtMoneyT(v))} keyboardType="numeric" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={tf.lbl}>Summagacha</Text>
                    <TextInput style={tf.inp} placeholder="0" placeholderTextColor="#9CA3AF" value={summagacha} onChangeText={(v) => setSummagacha(fmtMoneyT(v))} keyboardType="numeric" />
                  </View>
                </View>
                <Text style={tf.lbl}>Rassrochka ID</Text>
                <TextInput style={tf.inp} placeholder="64189" placeholderTextColor="#9CA3AF" value={rassrochkaId} onChangeText={(v) => setRassrochkaId(v.replace(/\D/g, ''))} keyboardType="numeric" />
              </View>
            </ScrollView>
            <View style={tf.btns}>
              <TouchableOpacity style={tf.clearBtn} onPress={handleClear}>
                <Text style={tf.clearTxt}>Tozalash</Text>
              </TouchableOpacity>
              <TouchableOpacity style={tf.applyBtn} onPress={handleApply}>
                <Ionicons name="search" size={16} color="#fff" />
                <Text style={tf.applyTxt}>Izlash</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const tf = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: C.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '90%' },
  handle: { width: 40, height: 4, backgroundColor: '#E5E7EB', borderRadius: 2, alignSelf: 'center', marginTop: 10, marginBottom: 2 },
  hdr: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: C.border },
  title: { flex: 1, fontSize: 17, fontWeight: '700', color: C.text },
  closeBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  form: { paddingHorizontal: 16, paddingBottom: 12, gap: 2 },
  lbl: { fontSize: 13, fontWeight: '600', color: C.text, marginTop: 10, marginBottom: 4 },
  inp: { borderWidth: 1, borderColor: C.border, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 14, color: C.text, backgroundColor: '#FAFAFA' },
  row: { flexDirection: 'row', gap: 10 },
  chips: { flexDirection: 'row', gap: 8, marginBottom: 4 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: C.border, backgroundColor: '#F9FAFB' },
  chipActive: { backgroundColor: C.primary, borderColor: C.primary },
  chipTxt: { fontSize: 12, color: C.textSub, fontWeight: '500' },
  chipTxtActive: { color: '#fff', fontWeight: '600' },
  btns: { flexDirection: 'row', gap: 10, padding: 16, borderTopWidth: 1, borderTopColor: C.border },
  clearBtn: { flex: 1, paddingVertical: 13, borderRadius: 10, borderWidth: 1, borderColor: C.border, alignItems: 'center' },
  clearTxt: { fontSize: 14, fontWeight: '600', color: C.text },
  applyBtn: { flex: 2, paddingVertical: 13, borderRadius: 10, backgroundColor: C.primary, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 6 },
  applyTxt: { fontSize: 14, fontWeight: '700', color: '#fff' },
});

function StatisticsModal({ visible, onClose }) {
  const { getContractApplications, payments } = useAppContext();
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const contracts = getContractApplications();

  const stats = useMemo(() => {
    const rassrochkaSoni = contracts.length;
    const rassrochkaSummasi = contracts.reduce((s, a) => s + (a.productSum || 0), 0);
    const filteredPayments = payments.filter((p) => {
      if (!dateFrom && !dateTo) return true;
      const pDate = new Date(p.date);
      if (dateFrom) {
        const [d, m, y] = dateFrom.split('.');
        if (pDate < new Date(`${y}-${m}-${d}`)) return false;
      }
      if (dateTo) {
        const [d, m, y] = dateTo.split('.');
        if (pDate > new Date(`${y}-${m}-${d}T23:59:59`)) return false;
      }
      return true;
    });
    const tolovSoni = filteredPayments.length;
    const tolovSummasi = filteredPayments.reduce((s, p) => s + (p.amount || 0), 0);
    const totalDebt = contracts.reduce((s, a) => {
      const paid = payments.filter((p) => p.applicationId === a.id).reduce((t, p) => t + p.amount, 0);
      return s + Math.max(0, (a.productSum - a.initialPayment) - paid);
    }, 0);
    const saldo = tolovSummasi - totalDebt;
    return { rassrochkaSoni, rassrochkaSummasi, tolovSoni, tolovSummasi, saldo };
  }, [contracts, payments, dateFrom, dateTo]);

  function fmtDate(v) {
    const n = v.replace(/\D/g, '').slice(0, 8);
    if (n.length <= 2) return n;
    if (n.length <= 4) return `${n.slice(0, 2)}.${n.slice(2)}`;
    return `${n.slice(0, 2)}.${n.slice(2, 4)}.${n.slice(4)}`;
  }

  return (
    <Modal visible={visible} animationType="slide" statusBarTranslucent>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.statsBackBtn}>
            <Ionicons name="arrow-back" size={22} color={C.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Statistika</Text>
          <View style={{ width: 36 }} />
        </View>

        <ScrollView contentContainerStyle={styles.statsScrollContent}>
          <View style={styles.statsDateRow}>
            <View style={styles.statsDateField}>
              <Text style={styles.statsDateLabel}>Sanadan</Text>
              <View style={styles.statsDateInput}>
                <TextInput
                  style={styles.statsDateText}
                  placeholder="kk-oo-yyyy"
                  placeholderTextColor="#9CA3AF"
                  value={dateFrom}
                  onChangeText={(v) => setDateFrom(fmtDate(v))}
                  keyboardType="numeric"
                  maxLength={10}
                />
                <Ionicons name="calendar-outline" size={18} color={C.textSub} />
              </View>
            </View>
            <View style={styles.statsDateField}>
              <Text style={styles.statsDateLabel}>Sanagacha</Text>
              <View style={styles.statsDateInput}>
                <TextInput
                  style={styles.statsDateText}
                  placeholder="kk-oo-yyyy"
                  placeholderTextColor="#9CA3AF"
                  value={dateTo}
                  onChangeText={(v) => setDateTo(fmtDate(v))}
                  keyboardType="numeric"
                  maxLength={10}
                />
                <Ionicons name="calendar-outline" size={18} color={C.textSub} />
              </View>
            </View>
          </View>

          <View style={styles.statsGrid}>
            <View style={[styles.statsCard, { borderLeftColor: '#22C55E', borderLeftWidth: 3 }]}>
              <View style={[styles.statsDot, { backgroundColor: '#22C55E' }]} />
              <Text style={styles.statsCardLabel}>Rassrochka soni</Text>
              <Text style={styles.statsCardValue}>{stats.rassrochkaSoni}</Text>
            </View>
            <View style={[styles.statsCard, { borderLeftColor: '#8B5CF6', borderLeftWidth: 3 }]}>
              <View style={[styles.statsDot, { backgroundColor: '#8B5CF6' }]} />
              <Text style={styles.statsCardLabel}>Rassrochka summasi</Text>
              <Text style={styles.statsCardValue}>
                {stats.rassrochkaSummasi.toLocaleString('ru-RU')}{' '}
                <Text style={styles.statsCardUnit}>so'm</Text>
              </Text>
            </View>
            <View style={[styles.statsCard, { borderLeftColor: '#3B82F6', borderLeftWidth: 3 }]}>
              <View style={[styles.statsDot, { backgroundColor: '#3B82F6' }]} />
              <Text style={styles.statsCardLabel}>To'lov soni</Text>
              <Text style={styles.statsCardValue}>{stats.tolovSoni}</Text>
            </View>
            <View style={[styles.statsCard, { borderLeftColor: '#F97316', borderLeftWidth: 3 }]}>
              <View style={[styles.statsDot, { backgroundColor: '#F97316' }]} />
              <Text style={styles.statsCardLabel}>To'lov summasi</Text>
              <Text style={styles.statsCardValue}>
                {stats.tolovSummasi.toLocaleString('ru-RU')}{' '}
                <Text style={styles.statsCardUnit}>so'm</Text>
              </Text>
            </View>
          </View>

          <View style={[styles.statsCard, styles.statsCardFull, { borderLeftColor: '#F97316', borderLeftWidth: 3, marginHorizontal: 14 }]}>
            <View style={[styles.statsDot, { backgroundColor: '#F97316' }]} />
            <Text style={styles.statsCardLabel}>Saldo</Text>
            <Text style={[styles.statsCardValue, { color: stats.saldo >= 0 ? C.green : C.red }]}>
              {stats.saldo.toLocaleString('ru-RU')}{' '}
              <Text style={styles.statsCardUnit}>so'm</Text>
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

function PaymentModal({ visible, app, onClose, onPay }) {
  const [amount, setAmount] = useState('');
  const { getDebt } = useAppContext();

  if (!app) return null;

  const debt = getDebt(app.id);
  const monthly = app.paymentPeriod > 0
    ? Math.round((app.productSum - app.initialPayment) / app.paymentPeriod)
    : 0;

  function handlePay() {
    const num = parseInt(amount.replace(/\s/g, ''));
    if (!num || num <= 0) {
      Alert.alert('Xato', "To'lov summasini kiriting");
      return;
    }
    onPay(app.id, num);
    setAmount('');
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.payOverlay}>
          <View style={styles.paySheet}>
            <Text style={styles.payTitle}>To'lov qilish</Text>
            <Text style={styles.payName}>{app.fullName}</Text>

            <View style={styles.payInfoRow}>
              <Text style={styles.payInfoLabel}>Shartnoma</Text>
              <Text style={styles.payInfoValue}>#{app.contractNumber}</Text>
            </View>
            <View style={styles.payInfoRow}>
              <Text style={styles.payInfoLabel}>Oylik to'lov</Text>
              <Text style={styles.payInfoValue}>{monthly.toLocaleString('ru-RU')} so'm</Text>
            </View>
            <View style={styles.payInfoRow}>
              <Text style={styles.payInfoLabel}>Maksimal to'lov</Text>
              <Text style={styles.payInfoValue}>{(app.productSum - app.initialPayment).toLocaleString('ru-RU')} so'm</Text>
            </View>

            <View style={[
              styles.debtRow,
              { backgroundColor: debt > 0 ? C.redBg : debt < 0 ? '#F0FDF4' : C.greenBg },
            ]}>
              <Text style={[styles.debtLabel, { color: debt > 0 ? C.red : C.green }]}>
                {debt < 0 ? "Ortiqcha to'lov" : 'Qarz'}
              </Text>
              <Text style={[styles.debtAmount, { color: debt > 0 ? C.red : C.green }]}>
                {Math.abs(debt).toLocaleString('ru-RU')} so'm
              </Text>
            </View>

            <Text style={styles.fieldLabel}>To'lov summasi</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Summani kiriting"
              placeholderTextColor="#9CA3AF"
              value={amount}
              onChangeText={(v) => setAmount(formatMoney(v))}
              keyboardType="numeric"
              autoFocus
            />

            <View style={styles.payBtns}>
              <TouchableOpacity style={styles.payCancelBtn} onPress={() => { setAmount(''); onClose(); }}>
                <Text style={styles.payCancelText}>Bekor</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.payConfirmBtn} onPress={handlePay}>
                <Text style={styles.payConfirmText}>To'lash</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function ResultCard({ app, onPay }) {
  const { getDebt } = useAppContext();
  const debt = getDebt(app.id);
  const monthly = app.paymentPeriod > 0
    ? Math.round((app.productSum - app.initialPayment) / app.paymentPeriod)
    : 0;
  const maxPayment = app.productSum - app.initialPayment;

  return (
    <View style={styles.resultCard}>
      <View style={styles.resultHeader}>
        <View>
          <Text style={styles.resultName}>{app.fullName}</Text>
          <Text style={styles.resultProduct}>{app.productName}</Text>
        </View>
      </View>

      <View style={styles.resultInfoGrid}>
        <View style={styles.resultInfoRow}>
          <Text style={styles.resultLabel}>Shartnoma</Text>
          <Text style={styles.resultValue}>#{app.contractNumber}</Text>
        </View>
        <View style={styles.resultInfoRow}>
          <Text style={styles.resultLabel}>Oylik to'lov</Text>
          <Text style={[styles.resultValue, { color: C.blue }]}>{monthly.toLocaleString('ru-RU')} so'm</Text>
        </View>
        <View style={styles.resultInfoRow}>
          <Text style={styles.resultLabel}>Maksimal to'lov</Text>
          <Text style={styles.resultValue}>{maxPayment.toLocaleString('ru-RU')} so'm</Text>
        </View>
      </View>

      <View style={styles.resultBottom}>
        <View style={[styles.debtRow, { flex: 1, marginRight: 10, marginBottom: 0, borderRadius: 8, backgroundColor: debt < 0 ? C.greenBg : debt === 0 ? C.greenBg : '#FFF7ED' }]}>
          <Text style={[styles.debtLabel, { color: debt <= 0 ? C.green : C.orange }]}>
            {debt < 0 ? "Ortiqcha" : 'Qarz'}
          </Text>
          <Text style={[styles.debtAmount, { color: debt <= 0 ? C.green : C.orange }]}>
            {Math.abs(debt).toLocaleString('ru-RU')} so'm
          </Text>
        </View>
        <TouchableOpacity style={styles.payBtn} onPress={() => onPay(app)}>
          <Text style={styles.payBtnText}>To'lov</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function TolovlarScreen() {
  const { getContractApplications, addPayment, payments } = useAppContext();
  const [showSearch, setShowSearch] = useState(false);
  const [showKalkulyator, setShowKalkulyator] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [paymentFilter, setPaymentFilter] = useState(null);
  const [searchQuery, setSearchQuery] = useState(null);
  const [payApp, setPayApp] = useState(null);
  const [showPayModal, setShowPayModal] = useState(false);

  const contracts = getContractApplications();

  const results = useMemo(() => {
    if (!searchQuery) return [];
    const { fish, passport, jshshir, rassrochkaId } = searchQuery;
    if (!fish && !passport && !jshshir && !rassrochkaId) return [];

    return contracts.filter((app) => {
      if (fish && !app.fullName.toLowerCase().includes(fish.toLowerCase())) return false;
      if (passport) {
        const passStr = `${app.passportSeries || ''}${app.passportNumber || ''}`.toLowerCase();
        if (!passStr.includes(passport.toLowerCase().replace(/\s/g, ''))) return false;
      }
      if (jshshir && !(app.jshshir || '').includes(jshshir)) return false;
      if (rassrochkaId && app.contractNumber !== parseInt(rassrochkaId)) return false;
      return true;
    });
  }, [searchQuery, contracts]);

  const [currentPage, setCurrentPage] = useState(1);
  const PER_PAGE = 10;
  const totalPages = Math.ceil(results.length / PER_PAGE);
  const pageData = useMemo(() => {
    const start = (currentPage - 1) * PER_PAGE;
    return results.slice(start, start + PER_PAGE);
  }, [results, currentPage]);

  function handleSearch(query) {
    setSearchQuery(query);
    setShowSearch(false);
    setCurrentPage(1);
  }

  function handlePay(app) {
    setPayApp(app);
    setShowPayModal(true);
  }

  function handleConfirmPay(appId, amount) {
    addPayment(appId, amount);
    Alert.alert("To'lov qabul qilindi", `${amount.toLocaleString('ru-RU')} so'm muvaffaqiyatli qabul qilindi`);
  }

  const hasSearched = searchQuery !== null && (searchQuery.fish || searchQuery.passport || searchQuery.jshshir || searchQuery.rassrochkaId);

  const filteredPayments = useMemo(() => {
    if (!paymentFilter) return [];
    const f = paymentFilter;
    const enriched = payments.map((p) => ({
      ...p,
      contract: contracts.find((c) => c.id === p.applicationId) || null,
    }));
    return enriched.filter((item) => {
      const c = item.contract;
      if (!c) return false;
      if (f.fish && !c.fullName.toLowerCase().includes(f.fish.toLowerCase())) return false;
      if (f.passport) {
        const ps = `${c.passportSeries || ''}${c.passportNumber || ''}`.toLowerCase();
        if (!ps.includes(f.passport.toLowerCase().replace(/\s/g, ''))) return false;
      }
      if (f.rassrochkaId && c.contractNumber !== parseInt(f.rassrochkaId)) return false;
      if (f.summadan) { const mn = parseInt(f.summadan.replace(/\s/g, '')); if (!isNaN(mn) && item.amount < mn) return false; }
      if (f.summagacha) { const mx = parseInt(f.summagacha.replace(/\s/g, '')); if (!isNaN(mx) && item.amount > mx) return false; }
      if (f.sanadan && f.sanadan.length === 10) {
        const [dd, mm, yy] = f.sanadan.split('.');
        const fd = new Date(`${yy}-${mm}-${dd}`);
        const pd2 = new Date((item.date || '').split('.').reverse().join('-'));
        if (!isNaN(fd.getTime()) && !isNaN(pd2.getTime()) && pd2 < fd) return false;
      }
      if (f.sanagacha && f.sanagacha.length === 10) {
        const [dd, mm, yy] = f.sanagacha.split('.');
        const fd = new Date(`${yy}-${mm}-${dd}T23:59:59`);
        const pd2 = new Date((item.date || '').split('.').reverse().join('-'));
        if (!isNaN(fd.getTime()) && !isNaN(pd2.getTime()) && pd2 > fd) return false;
      }
      return true;
    });
  }, [payments, contracts, paymentFilter]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>To'lovlar</Text>
        <TouchableOpacity onPress={() => setShowKalkulyator(true)}>
          <Ionicons name="calculator-outline" size={24} color={C.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.toolbar}>
        <TouchableOpacity style={[styles.filterBtn, paymentFilter && { borderColor: C.primary, backgroundColor: C.primary }]} onPress={() => setShowFilter(true)}>
          <Ionicons name="filter-outline" size={20} color={paymentFilter ? '#fff' : C.textSub} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.statsBtn} onPress={() => setShowStats(true)}>
          <Ionicons name="bar-chart-outline" size={20} color={C.textSub} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.acceptBtn} onPress={() => setShowSearch(true)}>
          <Text style={styles.acceptBtnText}>To'lov qabul qilish</Text>
        </TouchableOpacity>
      </View>

      {paymentFilter ? (
        <FlatList
          data={filteredPayments}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.resultList}
          renderItem={({ item }) => (
            <View style={styles.payHistCard}>
              <View style={styles.payHistTop}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.payHistName}>{item.contract?.fullName || '—'}</Text>
                  <Text style={styles.payHistSub}>Shartnoma #{item.contract?.contractNumber} • {item.date}</Text>
                </View>
                <View style={styles.payHistBadge}>
                  <Text style={styles.payHistBadgeTxt}>Muvaffaqiyatli</Text>
                </View>
              </View>
              <View style={styles.payHistBottom}>
                <Text style={styles.payHistAmount}>{item.amount.toLocaleString('ru-RU')} so'm</Text>
                <Text style={styles.payHistPass}>{item.contract?.passportSeries}{item.contract?.passportNumber}</Text>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Ionicons name="search-outline" size={48} color="#D1D5DB" />
              <Text style={styles.emptyTitle}>To'lovlar topilmadi</Text>
            </View>
          }
        />
      ) : !hasSearched ? (
        <View style={styles.idleWrap}>
          <View style={styles.tableHeaderRow}>
            <Text style={[styles.thCell, { width: 50 }]}>№</Text>
            <Text style={[styles.thCell, { flex: 1 }]}>TO'LIQ ISMI</Text>
          </View>
          <View style={styles.emptyWrap}>
            <Ionicons name="search-outline" size={56} color="#D1D5DB" />
            <Text style={styles.emptyTitle}>Izlash orqali mijozni toping</Text>
            <Text style={styles.emptySubtitle}>
              F.I.SH, Passport, JSHSHIR yoki Rassrochka ID'si bo'yicha izlang
            </Text>
            <TouchableOpacity style={styles.searchStartBtn} onPress={() => setShowSearch(true)}>
              <Ionicons name="search" size={16} color="#fff" />
              <Text style={styles.searchStartBtnText}>Izlash</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <>
          <FlatList
            data={pageData}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => <ResultCard app={item} onPay={handlePay} />}
            contentContainerStyle={styles.resultList}
            ListEmptyComponent={
              <View style={styles.emptyWrap}>
                <Ionicons name="search-outline" size={48} color="#D1D5DB" />
                <Text style={styles.emptyTitle}>Natija topilmadi</Text>
                <Text style={styles.emptySubtitle}>Boshqa kalit so'z bilan izlang</Text>
              </View>
            }
          />
          {totalPages > 1 && (
            <View style={styles.pagination}>
              <View style={styles.perPageBadge}>
                <Text style={styles.perPageText}>{PER_PAGE}</Text>
                <Ionicons name="chevron-down" size={12} color={C.textSub} />
              </View>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((page) => (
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
        </>
      )}

      <SearchModal
        visible={showSearch}
        onClose={() => setShowSearch(false)}
        onSearch={handleSearch}
      />
      <KalkulyatorModal visible={showKalkulyator} onClose={() => setShowKalkulyator(false)} />
      <StatisticsModal visible={showStats} onClose={() => setShowStats(false)} />
      <TolovFilterModal
        visible={showFilter}
        onClose={() => setShowFilter(false)}
        onApply={(f) => setPaymentFilter(f)}
        contracts={contracts}
      />

      <PaymentModal
        visible={showPayModal}
        app={payApp}
        onClose={() => { setShowPayModal(false); setPayApp(null); }}
        onPay={handleConfirmPay}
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
    gap: 8,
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
  statsBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9FAFB',
  },
  acceptBtn: {
    flex: 1,
    backgroundColor: C.primary,
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: 'center',
  },
  acceptBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },

  statsBackBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  statsScrollContent: { padding: 14, gap: 14, paddingBottom: 30 },
  statsDateRow: { flexDirection: 'row', gap: 10 },
  statsDateField: { flex: 1 },
  statsDateLabel: { fontSize: 13, fontWeight: '600', color: C.text, marginBottom: 6 },
  statsDateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: C.card,
    gap: 6,
  },
  statsDateText: { flex: 1, fontSize: 13, color: C.text, padding: 0 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  statsCard: {
    backgroundColor: C.card,
    borderRadius: 12,
    padding: 14,
    width: '47.5%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  statsCardFull: { width: 'auto' },
  statsDot: { width: 10, height: 10, borderRadius: 5, marginBottom: 8 },
  statsCardLabel: { fontSize: 12, color: C.textSub, marginBottom: 6, lineHeight: 16 },
  statsCardValue: { fontSize: 20, fontWeight: '800', color: C.primary },
  statsCardUnit: { fontSize: 13, fontWeight: '600', color: C.textSub },
  payHistCard: { backgroundColor: C.card, borderRadius: 12, marginHorizontal: 12, marginVertical: 5, padding: 14, borderWidth: 1, borderColor: C.border, elevation: 1 },
  payHistTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
  payHistName: { fontSize: 14, fontWeight: '700', color: C.text },
  payHistSub: { fontSize: 12, color: C.textSub, marginTop: 2 },
  payHistBadge: { backgroundColor: C.greenBg, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  payHistBadgeTxt: { fontSize: 11, color: C.green, fontWeight: '600' },
  payHistBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  payHistAmount: { fontSize: 16, fontWeight: '800', color: C.primary },
  payHistPass: { fontSize: 12, color: C.textSub, fontWeight: '500' },
  idleWrap: { flex: 1, backgroundColor: C.card, margin: 12, borderRadius: 12, borderWidth: 1, borderColor: C.border, overflow: 'hidden' },
  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  thCell: { fontSize: 12, fontWeight: '700', color: C.textSub, textTransform: 'uppercase' },
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30, gap: 10 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: C.text },
  emptySubtitle: { fontSize: 13, color: C.textSub, textAlign: 'center', lineHeight: 20 },
  searchStartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: C.blue,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 6,
  },
  searchStartBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },

  resultList: { padding: 12, gap: 12, paddingBottom: 24 },
  resultCard: {
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: C.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 3,
  },
  resultHeader: { marginBottom: 10 },
  resultName: { fontSize: 16, fontWeight: '700', color: C.primary },
  resultProduct: { fontSize: 13, color: C.textSub, marginTop: 2 },
  resultInfoGrid: { gap: 6, marginBottom: 10 },
  resultInfoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  resultLabel: { fontSize: 13, color: C.textSub },
  resultValue: { fontSize: 13, color: C.text, fontWeight: '600' },
  resultBottom: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  debtRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: C.greenBg,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  debtLabel: { fontSize: 13, fontWeight: '600' },
  debtAmount: { fontSize: 15, fontWeight: '700' },
  payBtn: {
    backgroundColor: C.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  payBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },

  searchOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  searchSheet: {
    backgroundColor: C.card,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 30,
    maxHeight: '85%',
  },
  searchHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 4,
  },
  searchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  searchTitle: { fontSize: 18, fontWeight: '700', color: C.primary },
  closeBtn: { padding: 4 },
  searchForm: { padding: 20, gap: 4 },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: C.text, marginTop: 10, marginBottom: 4 },
  searchInput: {
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: C.text,
    backgroundColor: '#F9FAFB',
  },
  searchBtns: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 10,
    gap: 12,
  },
  clearBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
  },
  clearBtnText: { color: C.text, fontWeight: '600', fontSize: 15 },
  searchBtn: {
    flex: 2,
    paddingVertical: 13,
    borderRadius: 10,
    backgroundColor: C.primary,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  searchBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },

  payOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  paySheet: {
    backgroundColor: C.card,
    borderRadius: 20,
    padding: 20,
    gap: 10,
  },
  payTitle: { fontSize: 18, fontWeight: '700', color: C.primary },
  payName: { fontSize: 15, fontWeight: '600', color: C.text, marginBottom: 4 },
  payInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  payInfoLabel: { fontSize: 13, color: C.textSub },
  payInfoValue: { fontSize: 13, color: C.text, fontWeight: '600' },
  paidBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: C.greenBg,
    padding: 12,
    borderRadius: 10,
  },
  paidText: { fontSize: 14, color: C.green, fontWeight: '600' },
  payBtns: { flexDirection: 'row', gap: 10, marginTop: 6 },
  payCancelBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
  },
  payCancelText: { color: C.text, fontWeight: '600', fontSize: 14 },
  payConfirmBtn: {
    flex: 2,
    paddingVertical: 13,
    borderRadius: 10,
    backgroundColor: C.primary,
    alignItems: 'center',
  },
  payConfirmText: { color: '#fff', fontWeight: '700', fontSize: 14 },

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

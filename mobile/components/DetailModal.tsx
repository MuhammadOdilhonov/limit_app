import StatusBadge from '@/components/StatusBadge';
import { TARIFS, useAppContext, BACKEND_URL } from '@/context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import {
  startMyId,
  MyIdError,
  MyIdBuildMode,
  MyIdLocale,
  MyIdEntryType,
} from './SafeMyId';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import {
  Alert,
  Image,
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
  bg: '#F0F2F5',
  card: '#FFFFFF',
  border: '#E5E7EB',
  text: '#111827',
  textSub: '#6B7280',
  red: '#DC2626',
  green: '#16A34A',
  greenBg: '#ECFDF5',
  purple: '#7C3AED',
};

function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || '—'}</Text>
    </View>
  );
}
function SectionTitle({ title }) {
  return <Text style={styles.sectionTitle}>{title}</Text>;
}
function Card({ children, style = undefined }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

function formatCardNum(val) {
  const d = val.replace(/\D/g, '').slice(0, 16);
  return d.replace(/(\d{4})(?=\d)/g, '$1 ');
}
function formatExpiry(val) {
  const d = val.replace(/\D/g, '').slice(0, 4);
  if (d.length <= 2) return d;
  return `${d.slice(0, 2)}/${d.slice(2)}`;
}

function AppInfoContent({ app }) {
  const tarif = TARIFS.find((t) => t.id === app.tarif);
  return (
    <>
      <Card>
        <SectionTitle title="Umumiy ma'lumotlar" />
        <InfoRow label="Ism" value={app.firstName} />
        <InfoRow label="Familiya" value={app.lastName} />
        <InfoRow label="Otasini ismi" value={app.middleName} />
        <InfoRow label="Tug'ilgan sana" value={app.birthDate} />
        <InfoRow label="Jins" value={app.gender} />
        <InfoRow label="Tug'ilgan joyi" value={app.birthPlace} />
        <InfoRow label="Telefon 1" value={app.phone1} />
        <InfoRow label="Telefon 2" value={app.phone2} />
        <InfoRow label="Telefon 3" value={app.phone3} />
        <InfoRow label="JSHSHIR" value={app.jshshir} />
      </Card>
      <Card>
        <SectionTitle title="Pasport ma'lumotlari" />
        <InfoRow label="Fuqaroligi" value={app.citizenship} />
        <InfoRow label="Amal qilish muddati" value={app.passportValidUntil} />
        <InfoRow label="Berilgan sana" value={app.passportGivenDate} />
        <InfoRow label="Berilgan joy" value={app.passportGivenPlace} />
        <InfoRow label="Seriyasi" value={app.passportSeries} />
        <InfoRow label="Raqami" value={app.passportNumber} />
      </Card>
      <Card>
        <SectionTitle title="Bo'lib to'lash" />
        <InfoRow label="Tarif" value={tarif ? tarif.label : app.tarif} />
        <InfoRow label="Mahsulot summasi" value={app.productSum ? `${app.productSum.toLocaleString('ru-RU')} so'm` : '—'} />
        <InfoRow label="To'lov muddati" value={app.paymentPeriod ? `${app.paymentPeriod} oy` : '—'} />
        <InfoRow label="Boshlang'ich to'lov" value={app.initialPayment ? `${app.initialPayment.toLocaleString('ru-RU')} so'm` : '—'} />
        <InfoRow label="Plastik karta" value={app.hasPlasticCard ? 'Bor' : "Yo'q"} />
        <InfoRow label="Mahsulot nomi" value={app.productName} />
        <InfoRow label="Yaratilgan" value={app.createdAt} />
        {app.note ? <InfoRow label="Izoh" value={app.note} /> : null}
        {app.cancelReason ? <InfoRow label="Bekor sababi" value={app.cancelReason} /> : null}
      </Card>
      <Card>
        <SectionTitle title="Mahsulot rasmi" />
        {app.productImage ? (
          <Image source={{ uri: app.productImage }} style={styles.imagePreview} resizeMode="cover" />
        ) : (
          <View style={styles.imageBoxEmpty}><Ionicons name="image-outline" size={36} color="#D1D5DB" /><Text style={styles.imageEmptyText}>Rasm yuklanmagan</Text></View>
        )}
      </Card>
      <Card>
        <SectionTitle title="Pasport bilan rasm" />
        {app.passportImage ? (
          <Image source={{ uri: app.passportImage }} style={styles.imagePreview} resizeMode="cover" />
        ) : (
          <View style={styles.imageBoxEmpty}><Ionicons name="person-outline" size={36} color="#D1D5DB" /><Text style={styles.imageEmptyText}>Rasm yuklanmagan</Text></View>
        )}
      </Card>
      <Card>
        <SectionTitle title="Mijoz imzosi" />
        {app.signature ? (
          <Image source={{ uri: app.signature }} style={[styles.imagePreview, { backgroundColor: '#fff', height: 120 }]} resizeMode="contain" />
        ) : (
          <View style={styles.imageBoxEmpty}><Ionicons name="pencil-outline" size={36} color="#D1D5DB" /><Text style={styles.imageEmptyText}>Imzo qo'yilmagan</Text></View>
        )}
      </Card>
      {app.devices && app.devices.length > 0 && (
        <Card>
          <SectionTitle title="Qurilmalar" />
          <View style={styles.tableWrap}>
            <View style={styles.tableRowHead}>
              <Text style={[styles.tcell, styles.tcellH, { width: 40 }]}>№</Text>
              <Text style={[styles.tcell, styles.tcellH, { flex: 1 }]}>Qurilma</Text>
            </View>
            {app.devices.map((d, i) => (
              <View key={d.id} style={styles.tableRow}>
                <Text style={[styles.tcell, { width: 40 }]}>{i + 1}</Text>
                <Text style={[styles.tcell, { flex: 1 }]}>{d.name}</Text>
              </View>
            ))}
          </View>
        </Card>
      )}
      <Card>
        <SectionTitle title="To'lov grafikasi" />
        {app.paymentSchedule && app.paymentSchedule.length > 0 ? (
          <View style={styles.tableWrap}>
            <View style={styles.tableRowHead}>
              <Text style={[styles.tcell, styles.tcellH, { width: 34 }]}>№</Text>
              <Text style={[styles.tcell, styles.tcellH, { flex: 1 }]}>Sana</Text>
              <Text style={[styles.tcell, styles.tcellH, { flex: 1, textAlign: 'right' }]}>Summa</Text>
            </View>
            {app.paymentSchedule.map((s) => (
              <View key={s.num} style={styles.tableRow}>
                <Text style={[styles.tcell, { width: 34 }]}>{s.num}</Text>
                <Text style={[styles.tcell, { flex: 1 }]}>{s.date}</Text>
                <Text style={[styles.tcell, { flex: 1, textAlign: 'right' }]}>{s.amount.toLocaleString('ru-RU')} so'm</Text>
              </View>
            ))}
          </View>
        ) : <Text style={styles.emptyTxt}>To'lov grafigi mavjud emas</Text>}
      </Card>
    </>
  );
}

export default function DetailModal({ visible, app, onClose }) {
  const { updateApplicationStatus, updateApplicationData, user } = useAppContext() as any;
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);
  // MyID face scan
  const [facePhoto, setFacePhoto] = useState(null);
  const [myidScanning, setMyidScanning] = useState(false);
  // Card fields
  const [cardNum, setCardNum] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');

  if (!app) return null;

  function handleReject() {
    if (!rejectReason.trim()) { Alert.alert('Xato', 'Bekor qilish sababini kiriting'); return; }
    updateApplicationStatus(app.id, 'bekor', { cancelReason: rejectReason.trim() });
    setShowRejectModal(false);
    setRejectReason('');
    onClose();
  }

  function handleSendToReview() {
    updateApplicationStatus(app.id, 'identifikatsiya');
    onClose();
  }

  async function handleOpenCamera() {
    setMyidScanning(true);
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Ruxsat kerak', 'Kamera ishlatish uchun ruxsat bering');
      setMyidScanning(false);
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsEditing: true,
      aspect: [3, 4],
      cameraType: ImagePicker.CameraType.front,
    });
    setMyidScanning(false);
    if (!result.canceled && result.assets?.[0]) {
      setFacePhoto(result.assets[0].uri);
    }
  }

  async function handleMyIdVerify() {
    try {
      // 1. Capture Photo
      setMyidScanning(true);
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Ruxsat kerak', 'Kamera ishlatish uchun ruxsat bering');
        setMyidScanning(false);
        return;
      }
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.6,
        base64: true,
        allowsEditing: false,
        cameraType: ImagePicker.CameraType.front,
      });

      if (result.canceled || !result.assets?.[0]?.base64) {
        setMyidScanning(false);
        return;
      }

      // 2. Send to Backend (Create Task)
      const sessionResp = await fetch(`${BACKEND_URL}/api/myid/session/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          photo: result.assets[0].base64,
          pinfl: app.jshshir,
          birth_date: app.birthDate?.split('.').reverse().join('-') // kk.oo.yyyy -> yyyy-mm-dd
        })
      });
      const sessionData = await sessionResp.json();
      if (!sessionResp.ok) throw new Error(sessionData.detail || 'Topshiriq yaratishda xato');

      const jobId = sessionData.session_id;

      // 3. Polling for results (Step 3)
      let attempts = 0;
      const poll = async () => {
        if (attempts > 10) throw new Error('Vaqt tugadi. Qayta urining.');
        attempts++;

        const res = await fetch(`${BACKEND_URL}/api/myid/data/?code=${jobId}`, {
          headers: { 'Authorization': `Bearer ${user.token}` }
        });

        if (res.status === 202) {
          await new Promise(r => setTimeout(r, 2000));
          return poll();
        }

        const data = await res.json();
        if (res.ok && data.result_code === 1) {
          // Success! Get profile data
          const prof = data.profile || {};
          const fName = prof.first_name?.toUpperCase() || '';
          const lName = prof.last_name?.toUpperCase() || '';
          const mName = prof.middle_name?.toUpperCase() || '';

          // Update application data with real info from MyID
          updateApplicationData(app.id, {
            firstName: fName,
            lastName: lName,
            middleName: mName,
            fullName: `${lName} ${fName} ${mName}`.trim(),
            jshshir: prof.pinfl || app.jshshir,
            birthDate: prof.birth_date?.split('-').reverse().join('.') || app.birthDate,
            gender: prof.gender === 'male' ? 'Erkak' : 'Ayol',
            status: 'tekshiruv'
          });

          updateApplicationStatus(app.id, 'tekshiruv');
          Alert.alert('Muvaffaqiyat', 'Shaxs biometrik tasdiqlandi va ma\'lumotlar yangilandi!');
          onClose();
        } else {
          throw new Error(data.result_note || 'Identifikatsiya rad etildi');
        }
      };

      await poll();
    } catch (e: any) {
      Alert.alert('Xato', e.message || 'Identifikatsiya xatosi');
    } finally {
      setMyidScanning(false);
    }
  }

  function handleCardAttach() {
    if (cardNum.replace(/\s/g, '').length < 16) {
      Alert.alert('Xato', "Karta raqamini to'liq kiriting"); return;
    }
    if (!cardHolder.trim()) { Alert.alert('Xato', 'Karta egasi ismini kiriting'); return; }
    if (cardExpiry.length < 5) { Alert.alert('Xato', 'Muddatni kiriting (MM/YY)'); return; }
    updateApplicationStatus(app.id, 'tasdiqlandi');
    updateApplicationData(app.id, {
      plasticCardNumber: cardNum,
      plasticCardHolder: cardHolder.trim(),
      plasticCardExpiry: cardExpiry,
    });
    Alert.alert('Muvaffaqiyat', 'Karta biriktirildi va ariza tasdiqlandi!');
    onClose();
  }

  const renderContent = () => {
    if (app.status === 'tekshiruv' || app.status === 'identifikatsiya') {
      return (
        <>
          <Card style={styles.myidCard}>
            <View style={styles.myidHeader}>
              <View style={styles.myidBadge}>
                <Ionicons name="shield-checkmark" size={18} color="#fff" />
                <Text style={styles.myidBadgeTxt}>MyID</Text>
              </View>
              <View style={styles.myidTitleWrap}>
                <Text style={styles.myidTitle}>Identifikatsiya</Text>
                <Text style={styles.myidSub}>O'zbekiston Respublikasi • MyID</Text>
              </View>
            </View>
            <View style={styles.myidDivider} />

            <View style={styles.faceFrameWrap}>
              <View style={styles.faceFrame}>
                <View style={styles.faceCornerTL} />
                <View style={styles.faceCornerTR} />
                <View style={styles.faceCornerBL} />
                <View style={styles.faceCornerBR} />
                <Ionicons name="eye-outline" size={80} color="rgba(2,132,199,0.25)" />
              </View>
              <Text style={styles.faceInstruction}>
                "Identifikatsiyadan o'tish" tugmasini bosing va yuzingizni ramka ichiga joylashtiring
              </Text>
            </View>

            <View style={styles.actionRow}>
              <TouchableOpacity style={[styles.rejectBtn, { flex: 0, paddingHorizontal: 15 }]} onPress={() => setShowRejectModal(true)}>
                <Ionicons name="close-circle-outline" size={16} color={C.red} />
                <Text style={styles.rejectBtnTxt}>Rad etish</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.approveBtn, { backgroundColor: '#0284C7' }]}
                onPress={handleMyIdVerify}
                disabled={myidScanning}
              >
                <Ionicons name="scan-circle" size={20} color="#fff" />
                <Text style={styles.approveBtnTxt}>
                  {myidScanning ? 'Yuklanmoqda...' : "O'tish"}
                </Text>
              </TouchableOpacity>
            </View>
          </Card>
          <AppInfoContent app={app} />
        </>
      );
    }

    if (app.status === 'karta_birik') {
      return (
        <>
          <Card style={styles.cardAttachCard}>
            <Text style={styles.cardAttachTitle}>Karta biriktirish</Text>
            <View style={styles.cardVisual}>
              <View style={styles.cardVisualChip}>
                <Ionicons name="wifi-outline" size={18} color="rgba(255,255,255,0.7)" style={{ transform: [{ rotate: '90deg' }] }} />
              </View>
              <Text style={styles.cardVisualNum}>{cardNum || 'XXXX XXXX XXXX XXXX'}</Text>
              <View style={styles.cardVisualBottom}>
                <Text style={styles.cardVisualLabel}>{cardHolder || 'KARTA EGASI'}</Text>
                <Text style={styles.cardVisualExpiry}>{cardExpiry || 'MM/YY'}</Text>
              </View>
            </View>
            <Text style={styles.fieldLbl}>Karta raqami *</Text>
            <TextInput
              style={styles.inp} placeholder="XXXX XXXX XXXX XXXX"
              placeholderTextColor="#9CA3AF" value={cardNum}
              onChangeText={(v) => setCardNum(formatCardNum(v))}
              keyboardType="numeric" maxLength={19}
            />
            <Text style={styles.fieldLbl}>Karta egasi *</Text>
            <TextInput
              style={styles.inp} placeholder="TO'LIQ ISM"
              placeholderTextColor="#9CA3AF" value={cardHolder}
              onChangeText={(v) => setCardHolder(v.toUpperCase())}
              autoCapitalize="characters"
            />
            <Text style={styles.fieldLbl}>Muddati *</Text>
            <TextInput
              style={styles.inp} placeholder="MM/YY"
              placeholderTextColor="#9CA3AF" value={cardExpiry}
              onChangeText={(v) => setCardExpiry(formatExpiry(v))}
              keyboardType="numeric" maxLength={5}
            />
            <TouchableOpacity style={[styles.approveBtn, { marginTop: 16, flex: 0, paddingVertical: 14 }]} onPress={handleCardAttach}>
              <Ionicons name="card-outline" size={18} color="#fff" />
              <Text style={styles.approveBtnTxt}>Kartani biriktirish</Text>
            </TouchableOpacity>
          </Card>
          <AppInfoContent app={app} />
        </>
      );
    }

    return (
      <>
        <Card>
          <View style={styles.statusRow}><Text style={styles.statusLbl}>Holati:</Text><StatusBadge status={app.status} /></View>
          {app.contractNumber ? (
            <View style={styles.contractRow}>
              <Ionicons name="document-text-outline" size={14} color={C.blue} />
              <Text style={styles.contractTxt}>Shartnoma #{app.contractNumber}</Text>
            </View>
          ) : null}
          {app.status === 'bekor' && app.cancelReason ? (
            <View style={styles.rejectReasonBox}>
              <Text style={styles.rejectReasonLbl}>Bekor qilish sababi:</Text>
              <Text style={styles.rejectReasonTxt}>{app.cancelReason}</Text>
            </View>
          ) : null}
          {app.plasticCardNumber ? (
            <View style={styles.cardInfoRow}>
              <Ionicons name="card-outline" size={16} color={C.purple} />
              <Text style={styles.cardInfoTxt}>{app.plasticCardNumber} • {app.plasticCardHolder} • {app.plasticCardExpiry}</Text>
            </View>
          ) : null}
        </Card>
        <AppInfoContent app={app} />
      </>
    );
  };

  return (
    <Modal visible={visible} animationType="slide" statusBarTranslucent>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={22} color={C.text} />
            </TouchableOpacity>
            <Text style={styles.headerTitle} numberOfLines={1}>{app.fullName}</Text>
            <View style={{ width: 36 }} />
          </View>
          <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
            {renderContent()}
            <View style={{ height: 24 }} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>

      <Modal visible={showRejectModal} transparent animationType="fade">
        <View style={styles.rejectOverlay}>
          <View style={styles.rejectSheet}>
            <Text style={styles.rejectTitle}>Rad etish sababi</Text>
            <TextInput
              style={[styles.inp, { height: 90, paddingTop: 10, textAlignVertical: 'top' }]}
              placeholder="Bekor qilish sababini yozing *" placeholderTextColor="#9CA3AF"
              value={rejectReason} onChangeText={setRejectReason} multiline autoFocus
            />
            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => { setShowRejectModal(false); setRejectReason(''); }}>
                <Text style={styles.cancelTxt}>Bekor</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.rejectBtn, { flex: 1, backgroundColor: C.red }]} onPress={handleReject}>
                <Text style={[styles.rejectBtnTxt, { color: '#fff' }]}>Rad etish</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, paddingHorizontal: 14, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: C.border, gap: 10 },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 16, fontWeight: '700', color: C.primary },
  scroll: { flex: 1 },
  scrollContent: { padding: 14, gap: 12 },
  card: { backgroundColor: C.card, borderRadius: 12, padding: 14, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 2 },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  statusLbl: { fontSize: 14, color: C.textSub, fontWeight: '500' },
  reviewNote: { fontSize: 13, color: C.textSub, marginBottom: 10, lineHeight: 18 },
  contractRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 },
  contractTxt: { fontSize: 13, color: C.blue, fontWeight: '600' },
  cardInfoRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8, backgroundColor: '#F5F3FF', padding: 8, borderRadius: 8 },
  cardInfoTxt: { fontSize: 12, color: C.purple, fontWeight: '600', flex: 1 },
  actionRow: { flexDirection: 'row', gap: 10, marginTop: 4 },
  rejectBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 11, borderRadius: 10, borderWidth: 1.5, borderColor: C.red, backgroundColor: '#FFF5F5' },
  rejectBtnTxt: { color: C.red, fontWeight: '700', fontSize: 14 },
  approveBtn: { flex: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 11, borderRadius: 10, backgroundColor: C.green },
  approveBtnTxt: { color: '#fff', fontWeight: '700', fontSize: 14 },
  cancelBtn: { flex: 1, paddingVertical: 12, borderRadius: 10, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
  cancelTxt: { color: C.text, fontWeight: '600', fontSize: 14 },
  rejectReasonBox: { marginTop: 8, backgroundColor: '#FEF2F2', borderRadius: 8, padding: 10, borderWidth: 1, borderColor: '#FECACA' },
  rejectReasonLbl: { fontSize: 12, color: C.red, fontWeight: '600', marginBottom: 2 },
  rejectReasonTxt: { fontSize: 13, color: '#7F1D1D' },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: C.primary, marginBottom: 10, paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: C.border },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  infoLabel: { fontSize: 13, color: C.textSub, flex: 1 },
  infoValue: { fontSize: 13, color: C.text, fontWeight: '500', flex: 1, textAlign: 'right' },
  imagePreview: { width: '100%', height: 180, borderRadius: 10, backgroundColor: '#F3F4F6' },
  imageBoxEmpty: { height: 90, borderRadius: 10, backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: C.border, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center', gap: 4 },
  imageEmptyText: { fontSize: 12, color: '#9CA3AF' },
  tableWrap: { borderWidth: 1, borderColor: C.border, borderRadius: 8, overflow: 'hidden' },
  tableRowHead: { flexDirection: 'row', backgroundColor: '#F9FAFB', paddingVertical: 8, paddingHorizontal: 10 },
  tableRow: { flexDirection: 'row', paddingVertical: 9, paddingHorizontal: 10, borderTopWidth: 1, borderTopColor: C.border },
  tcell: { fontSize: 12, color: C.text },
  tcellH: { fontSize: 11, fontWeight: '700', color: C.textSub },
  emptyTxt: { fontSize: 13, color: C.textSub, textAlign: 'center', padding: 16 },
  inp: { borderWidth: 1, borderColor: C.border, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 14, color: C.text, backgroundColor: '#FAFAFA', marginBottom: 2 },
  fieldLbl: { fontSize: 13, fontWeight: '600', color: C.text, marginTop: 10, marginBottom: 4 },
  myidCard: { borderWidth: 2, borderColor: '#0284C7', backgroundColor: '#F0F9FF' },
  myidHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 4 },
  myidBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#0284C7', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  myidBadgeTxt: { fontSize: 13, fontWeight: '800', color: '#fff' },
  myidTitleWrap: { flex: 1 },
  myidTitle: { fontSize: 15, fontWeight: '700', color: '#0C4A6E' },
  myidSub: { fontSize: 11, color: '#0284C7' },
  myidDivider: { height: 1, backgroundColor: '#BAE6FD', marginVertical: 12 },
  faceFrameWrap: { alignItems: 'center', paddingVertical: 10, gap: 12 },
  faceFrame: { width: 200, height: 240, borderRadius: 100, borderWidth: 3, borderColor: '#0284C7', borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E0F2FE', position: 'relative' },
  faceCornerTL: { position: 'absolute', top: -3, left: -3, width: 24, height: 24, borderTopWidth: 4, borderLeftWidth: 4, borderColor: '#0284C7', borderTopLeftRadius: 10 },
  faceCornerTR: { position: 'absolute', top: -3, right: -3, width: 24, height: 24, borderTopWidth: 4, borderRightWidth: 4, borderColor: '#0284C7', borderTopRightRadius: 10 },
  faceCornerBL: { position: 'absolute', bottom: -3, left: -3, width: 24, height: 24, borderBottomWidth: 4, borderLeftWidth: 4, borderColor: '#0284C7', borderBottomLeftRadius: 10 },
  faceCornerBR: { position: 'absolute', bottom: -3, right: -3, width: 24, height: 24, borderBottomWidth: 4, borderRightWidth: 4, borderColor: '#0284C7', borderBottomRightRadius: 10 },
  faceInstruction: { fontSize: 12, color: '#0369A1', textAlign: 'center', lineHeight: 18, paddingHorizontal: 10 },
  faceScanResult: { borderRadius: 14, overflow: 'hidden', height: 220, position: 'relative', marginBottom: 8 },
  facePhoto: { width: '100%', height: 220 },
  faceScanOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.55)', padding: 12, gap: 4 },
  faceScanBadge: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  faceScanBadgeTxt: { fontSize: 12, color: '#86EFAC', fontWeight: '700' },
  faceScanName: { fontSize: 13, color: '#fff', fontWeight: '700' },
  faceScanId: { fontSize: 11, color: 'rgba(255,255,255,0.75)' },
  retakeBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'center', paddingVertical: 6, paddingHorizontal: 12 },
  retakeTxt: { fontSize: 13, color: '#0284C7', fontWeight: '600' },
  cardAttachCard: { borderWidth: 2, borderColor: C.purple, backgroundColor: '#FAF5FF' },
  cardAttachTitle: { fontSize: 16, fontWeight: '700', color: C.purple, marginBottom: 14 },
  cardVisual: { height: 120, backgroundColor: C.primary, borderRadius: 14, padding: 16, justifyContent: 'space-between', marginBottom: 16 },
  cardVisualChip: { width: 32, height: 24, backgroundColor: 'rgba(255,215,0,0.7)', borderRadius: 4, alignItems: 'center', justifyContent: 'center' },
  cardVisualNum: { fontSize: 16, color: '#fff', fontWeight: '700', letterSpacing: 2 },
  cardVisualBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardVisualLabel: { fontSize: 11, color: 'rgba(255,255,255,0.8)', fontWeight: '600' },
  cardVisualExpiry: { fontSize: 13, color: '#fff', fontWeight: '700' },
  rejectOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 20 },
  rejectSheet: { backgroundColor: C.card, borderRadius: 16, padding: 20, gap: 14 },
  rejectTitle: { fontSize: 16, fontWeight: '700', color: C.primary },
});

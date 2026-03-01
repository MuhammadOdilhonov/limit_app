import { TARIFS, useAppContext } from '@/context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useMemo, useState } from 'react';
import {
  Alert, Image,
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
  red: '#DC2626',
  green: '#16A34A',
  greenBg: '#F0FDF4',
};

function FormLabel({ text, required }) {
  return (
    <Text style={styles.label}>
      {text}{required && <Text style={{ color: C.red }}> *</Text>}
    </Text>
  );
}

function FormInput({ placeholder, value, onChangeText, keyboardType, maxLength, style }) {
  return (
    <TextInput
      style={[styles.input, style]}
      placeholder={placeholder}
      placeholderTextColor="#9CA3AF"
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType || 'default'}
      maxLength={maxLength}
    />
  );
}

function TarifPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const selected = TARIFS.find((t) => t.id === value);
  return (
    <>
      <TouchableOpacity style={styles.pickerBtn} onPress={() => setOpen(true)}>
        <Text style={selected ? styles.pickerText : styles.pickerPlaceholder}>
          {selected ? selected.label : 'Tarifni tanlang'}
        </Text>
        <Ionicons name="chevron-down" size={18} color={C.textSub} />
      </TouchableOpacity>
      <Modal visible={open} transparent animationType="fade">
        <TouchableOpacity style={styles.pickerOverlay} onPress={() => setOpen(false)}>
          <View style={styles.pickerModal}>
            <Text style={styles.pickerModalTitle}>Tarifni tanlang</Text>
            {TARIFS.map((t) => (
              <TouchableOpacity
                key={t.id}
                style={[styles.pickerOption, value === t.id && styles.pickerOptionActive]}
                onPress={() => { onChange(t.id, t.months); setOpen(false); }}
              >
                <Text style={[styles.pickerOptionText, value === t.id && { color: C.blue, fontWeight: '700' }]}>
                  {t.label}
                </Text>
                {value === t.id && <Ionicons name="checkmark" size={18} color={C.blue} />}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

function ImagePickerField({ value, onPick }) {
  if (value) {
    return (
      <TouchableOpacity style={styles.imagePreviewWrap} onPress={onPick}>
        <Image source={{ uri: value }} style={styles.imagePreview} resizeMode="cover" />
        <View style={styles.imageOverlay}>
          <Ionicons name="camera" size={20} color="#fff" />
          <Text style={styles.imageOverlayText}>O'zgartirish</Text>
        </View>
      </TouchableOpacity>
    );
  }
  return (
    <TouchableOpacity style={styles.imagePicker} onPress={onPick}>
      <Ionicons name="camera-outline" size={28} color={C.blue} />
      <Text style={styles.imagePickerText}>Kamera orqali olish</Text>
    </TouchableOpacity>
  );
}

function formatBirthDate(val) {
  const nums = val.replace(/\D/g, '').slice(0, 8);
  if (nums.length <= 2) return nums;
  if (nums.length <= 4) return `${nums.slice(0, 2)}.${nums.slice(2)}`;
  return `${nums.slice(0, 2)}.${nums.slice(2, 4)}.${nums.slice(4)}`;
}

function formatPhone(val) {
  const nums = val.replace(/\D/g, '');
  let digits = nums.startsWith('998') ? nums.slice(3) : nums;
  digits = digits.slice(0, 9);
  if (digits.length === 0) return '+998 ';
  if (digits.length <= 2) return `+998 (${digits}`;
  if (digits.length <= 5) return `+998 (${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 7) return `+998 (${digits.slice(0, 2)}) ${digits.slice(2, 5)} ${digits.slice(5)}`;
  return `+998 (${digits.slice(0, 2)}) ${digits.slice(2, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`;
}

async function openCamera() {
  const { status } = await ImagePicker.requestCameraPermissionsAsync();
  if (status !== 'granted') {
    Alert.alert("Ruxsat kerak", "Kamera ishlatish uchun ruxsat bering");
    return null;
  }
  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 0.8,
    allowsEditing: true,
  });
  if (!result.canceled && result.assets && result.assets[0]) {
    return result.assets[0].uri;
  }
  return null;
}

function formatNumber(val) {
  if (!val) return '';
  const num = val.replace(/\D/g, '');
  return num.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function parseNumber(val) {
  return parseInt(val.replace(/\s/g, '')) || 0;
}

function generateSchedule(productSum, initialPayment, months) {
  if (!productSum || !months) return [];
  const base = productSum - initialPayment;
  if (base <= 0) return [];
  const monthly = Math.round(base / months);
  const schedule = [];
  const now = new Date();
  for (let i = 1; i <= months; i++) {
    const d = new Date(now);
    d.setMonth(d.getMonth() + i);
    schedule.push({
      num: i,
      date: `${d.getDate().toString().padStart(2, '0')}.${(d.getMonth() + 1).toString().padStart(2, '0')}.${d.getFullYear()}`,
      amount: monthly,
    });
  }
  return schedule;
}

export default function CreateArizaModal({ visible, onClose }) {
  const { addApplication } = useAppContext();

  const [passportLetters, setPassportLetters] = useState('');
  const [passportNums, setPassportNums] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [phone1, setPhone1] = useState('');
  const [phone2, setPhone2] = useState('');
  const [phone3, setPhone3] = useState('');
  const [tarif, setTarif] = useState('');
  const [paymentPeriod, setPaymentPeriod] = useState(0);
  const [productSum, setProductSum] = useState('');
  const [initialPayment, setInitialPayment] = useState('');
  const [productName, setProductName] = useState('');
  const [hasNoCard, setHasNoCard] = useState(false);
  const [productImage, setProductImage] = useState(null);
  const [passportImage, setPassportImage] = useState(null);
  const [note, setNote] = useState('');
  const [devices, setDevices] = useState([]);

  const [showDeviceModal, setShowDeviceModal] = useState(false);
  const [deviceName, setDeviceName] = useState('');
  const [deviceNextId, setDeviceNextId] = useState(1);

  const schedule = useMemo(() => {
    const sum = parseNumber(productSum);
    const init = parseNumber(initialPayment);
    return generateSchedule(sum, init, paymentPeriod);
  }, [productSum, initialPayment, paymentPeriod]);

  function handleTarifChange(id, months) {
    setTarif(id);
    setPaymentPeriod(months);
  }

  function handleAddDevice() {
    if (!deviceName.trim()) return;
    setDevices((prev) => [...prev, { id: deviceNextId, name: deviceName.trim() }]);
    setDeviceNextId((n) => n + 1);
    setDeviceName('');
    setShowDeviceModal(false);
  }

  function handleRemoveDevice(id) {
    setDevices((prev) => prev.filter((d) => d.id !== id));
  }

  function handleSave() {
    if (!passportLetters || !passportNums) {
      Alert.alert('Xato', 'Pasport seriyasini kiriting');
      return;
    }
    if (!birthDate) {
      Alert.alert('Xato', "Tug'ilgan sanani kiriting");
      return;
    }
    if (!phone1) {
      Alert.alert('Xato', 'Telefon raqam 1 ni kiriting');
      return;
    }
    if (!tarif) {
      Alert.alert('Xato', 'Tarifni tanlang');
      return;
    }
    if (!productSum) {
      Alert.alert('Xato', 'Mahsulot summasini kiriting');
      return;
    }
    if (!productName) {
      Alert.alert('Xato', 'Mahsulot nomini kiriting');
      return;
    }

    addApplication({
      firstName: 'Aniqlanmagan',
      lastName: 'Mijoz',
      middleName: '',
      passportSeries: passportLetters.toUpperCase(),
      passportNumber: passportNums,
      birthDate,
      phone1,
      phone2,
      phone3,
      tarif,
      productSum: parseNumber(productSum),
      paymentPeriod,
      initialPayment: parseNumber(initialPayment),
      productName,
      hasPlasticCard: !hasNoCard,
      productImage: productImage,
      passportImage: passportImage,
      note,
      devices,
      citizenship: "O'zbekiston",
      passportValidUntil: '',
      passportGivenDate: '',
      passportGivenPlace: '',
      gender: 'Erkak',
      birthPlace: '',
      jshshir: '',
    });

    onClose();
  }

  return (
    <Modal visible={visible} animationType="slide" statusBarTranslucent>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Ariza yaratish</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color={C.text} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">

            {paymentPeriod > 0 && (
              <View style={styles.periodBanner}>
                <Text style={styles.periodBannerText}>To'lov muddati: {paymentPeriod} oy</Text>
              </View>
            )}

            <View style={styles.card}>
              <FormLabel text="Pasport seriyasi" required />
              <View style={styles.row}>
                <FormInput
                  placeholder="AA"
                  value={passportLetters}
                  onChangeText={(v) => setPassportLetters(v.replace(/[^a-zA-Z]/g, '').toUpperCase())}
                  maxLength={2}
                  style={styles.passportLetters}
                />
                <FormInput
                  placeholder="1234567"
                  value={passportNums}
                  onChangeText={(v) => setPassportNums(v.replace(/\D/g, ''))}
                  keyboardType="numeric"
                  maxLength={7}
                  style={styles.passportNums}
                />
              </View>

              <FormLabel text="Tug'ilgan sana" required />
              <FormInput
                placeholder="DD.MM.YYYY"
                value={birthDate}
                onChangeText={(v) => setBirthDate(formatBirthDate(v))}
                keyboardType="numeric"
                maxLength={10}
              />

              <FormLabel text="Telefon raqam 1" required />
              <FormInput
                placeholder="+998 (99) 999 99 99"
                value={phone1}
                onChangeText={(v) => setPhone1(formatPhone(v))}
                keyboardType="phone-pad"
                maxLength={19}
              />

              <FormLabel text="Telefon raqam 2" />
              <FormInput
                placeholder="+998 (99) 999 99 99"
                value={phone2}
                onChangeText={(v) => setPhone2(formatPhone(v))}
                keyboardType="phone-pad"
                maxLength={19}
              />

              <FormLabel text="Telefon raqam 3" />
              <FormInput
                placeholder="+998 (99) 999 99 99"
                value={phone3}
                onChangeText={(v) => setPhone3(formatPhone(v))}
                keyboardType="phone-pad"
                maxLength={19}
              />

              <FormLabel text="Tarif" required />
              <TarifPicker value={tarif} onChange={handleTarifChange} />

              <FormLabel text="Mahsulot summasi" required />
              <FormInput
                placeholder="0"
                value={productSum}
                onChangeText={(v) => setProductSum(formatNumber(v))}
                keyboardType="numeric"
              />

              <FormLabel text="To'lov muddati" required />
              <View style={styles.readonlyField}>
                <Text style={styles.readonlyText}>{paymentPeriod ? `${paymentPeriod} oy` : 'Tarif tanlangandan so\'n'}</Text>
              </View>

              <FormLabel text="Boshlang'ich to'lov miqdori" required />
              <FormInput
                placeholder="0"
                value={initialPayment}
                onChangeText={(v) => setInitialPayment(formatNumber(v))}
                keyboardType="numeric"
              />

              <FormLabel text="Mahsulot nomi" required />
              <FormInput
                placeholder="Mahsulot nomini kiriting"
                value={productName}
                onChangeText={setProductName}
              />

              <TouchableOpacity style={styles.checkboxRow} onPress={() => setHasNoCard(!hasNoCard)}>
                <View style={[styles.checkbox, hasNoCard && styles.checkboxChecked]}>
                  {hasNoCard && <Ionicons name="checkmark" size={14} color="#fff" />}
                </View>
                <Text style={styles.checkboxLabel}>Plastik kartasi yo'q</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.card}>
              <FormLabel text="Mahsulot rasmi" required />
              <ImagePickerField
                value={productImage}
                onPick={async () => { const uri = await openCamera(); if (uri) setProductImage(uri); }}
              />

              <View style={{ height: 12 }} />
              <FormLabel text="Pasport bilan rasim" required />
              <ImagePickerField
                value={passportImage}
                onPick={async () => { const uri = await openCamera(); if (uri) setPassportImage(uri); }}
              />
            </View>

            <View style={styles.card}>
              <FormLabel text="Izoh" />
              <TextInput
                style={[styles.input, styles.textarea]}
                placeholder="Izoh yozing..."
                placeholderTextColor="#9CA3AF"
                value={note}
                onChangeText={setNote}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>

            <View style={styles.card}>
              <View style={styles.deviceHeader}>
                <Text style={styles.sectionTitle}>Qurilmani boshqarish xizmati</Text>
                <TouchableOpacity style={styles.addDeviceBtn} onPress={() => setShowDeviceModal(true)}>
                  <Ionicons name="add" size={20} color="#fff" />
                </TouchableOpacity>
              </View>

              {devices.length > 0 && (
                <View style={styles.tableWrap}>
                  <View style={styles.tableRowHead}>
                    <Text style={[styles.tableCell, styles.tableCellHead, { width: 40 }]}>№</Text>
                    <Text style={[styles.tableCell, styles.tableCellHead, { flex: 1 }]}>Qurilma</Text>
                    <Text style={[styles.tableCell, styles.tableCellHead, { width: 40 }]}></Text>
                  </View>
                  {devices.map((d, idx) => (
                    <View key={d.id} style={styles.tableRow}>
                      <Text style={[styles.tableCell, { width: 40 }]}>{idx + 1}</Text>
                      <Text style={[styles.tableCell, { flex: 1 }]}>{d.name}</Text>
                      <TouchableOpacity style={{ width: 40, alignItems: 'center' }} onPress={() => handleRemoveDevice(d.id)}>
                        <Text style={{ fontSize: 18, color: C.red, fontWeight: '700' }}>−</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}
            </View>

            {schedule.length > 0 && (
              <View style={styles.card}>
                <Text style={styles.sectionTitle}>To'lov grafikasi</Text>
                <View style={styles.tableWrap}>
                  <View style={styles.tableRowHead}>
                    <Text style={[styles.tableCell, styles.tableCellHead, { width: 36 }]}>№</Text>
                    <Text style={[styles.tableCell, styles.tableCellHead, { flex: 1 }]}>To'lov sanasi</Text>
                    <Text style={[styles.tableCell, styles.tableCellHead, { flex: 1, textAlign: 'right' }]}>To'lov summasi</Text>
                  </View>
                  {schedule.map((s) => (
                    <View key={s.num} style={styles.tableRow}>
                      <Text style={[styles.tableCell, { width: 36 }]}>{s.num}</Text>
                      <Text style={[styles.tableCell, { flex: 1 }]}>{s.date}</Text>
                      <Text style={[styles.tableCell, { flex: 1, textAlign: 'right' }]}>
                        {s.amount.toLocaleString('ru-RU')} so'm
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            <View style={{ height: 20 }} />
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelBtnText}>Bekor qilish</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>Saqlash</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>

      <Modal visible={showDeviceModal} transparent animationType="fade">
        <View style={styles.deviceModalOverlay}>
          <View style={styles.deviceModalContent}>
            <Text style={styles.deviceModalTitle}>Qurilma qo'shish</Text>
            <TextInput
              style={styles.input}
              placeholder="Qurilma nomi *"
              placeholderTextColor="#9CA3AF"
              value={deviceName}
              onChangeText={setDeviceName}
              autoFocus
            />
            <View style={styles.row}>
              <TouchableOpacity style={[styles.cancelBtn, { flex: 1 }]} onPress={() => { setShowDeviceModal(false); setDeviceName(''); }}>
                <Text style={styles.cancelBtnText}>Bekor</Text>
              </TouchableOpacity>
              <View style={{ width: 10 }} />
              <TouchableOpacity style={[styles.saveBtn, { flex: 1 }]} onPress={handleAddDevice}>
                <Text style={styles.saveBtnText}>Saqlash</Text>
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
  headerTitle: { fontSize: 18, fontWeight: '700', color: C.primary },
  closeBtn: { padding: 4 },
  scroll: { flex: 1 },
  scrollContent: { padding: 14, gap: 12 },
  periodBanner: {
    backgroundColor: C.blueBg,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  periodBannerText: { color: C.blue, fontWeight: '700', fontSize: 15, textAlign: 'center' },
  card: {
    backgroundColor: C.card,
    borderRadius: 12,
    padding: 14,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  label: { fontSize: 13, fontWeight: '600', color: C.text, marginTop: 6 },
  input: {
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 14,
    color: C.text,
    backgroundColor: '#FAFAFA',
  },
  textarea: { height: 80, paddingTop: 10 },
  row: { flexDirection: 'row', gap: 10 },
  passportLetters: { width: 70 },
  passportNums: { flex: 1 },
  readonlyField: {
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    backgroundColor: '#F3F4F6',
  },
  readonlyText: { fontSize: 14, color: C.textSub },
  pickerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    backgroundColor: '#FAFAFA',
  },
  pickerText: { fontSize: 14, color: C.text, flex: 1 },
  pickerPlaceholder: { fontSize: 14, color: '#9CA3AF', flex: 1 },
  pickerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  pickerModal: {
    backgroundColor: C.card,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 36,
  },
  pickerModalTitle: { fontSize: 16, fontWeight: '700', color: C.text, marginBottom: 14, textAlign: 'center' },
  pickerOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  pickerOptionActive: { backgroundColor: '#F0F9FF' },
  pickerOptionText: { fontSize: 15, color: C.text },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 10 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: C.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: { backgroundColor: C.blue, borderColor: C.blue },
  checkboxLabel: { fontSize: 14, color: C.text },
  imagePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1.5,
    borderColor: C.border,
    borderRadius: 10,
    borderStyle: 'dashed',
    paddingHorizontal: 14,
    paddingVertical: 14,
    backgroundColor: '#FAFAFA',
  },
  imagePickerText: { fontSize: 14, color: C.blue, fontWeight: '600' },
  imagePreviewWrap: { borderRadius: 10, overflow: 'hidden', height: 160, position: 'relative' },
  imagePreview: { width: '100%', height: 160, borderRadius: 10 },
  imageOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.45)', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 8 },
  imageOverlayText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: C.primary, marginBottom: 8 },
  deviceHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 },
  addDeviceBtn: {
    backgroundColor: C.blue,
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tableWrap: {
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 8,
    overflow: 'hidden',
    marginTop: 6,
  },
  tableRowHead: { flexDirection: 'row', backgroundColor: '#F9FAFB', paddingVertical: 8, paddingHorizontal: 10 },
  tableRow: { flexDirection: 'row', paddingVertical: 9, paddingHorizontal: 10, borderTopWidth: 1, borderTopColor: C.border },
  tableCell: { fontSize: 13, color: C.text },
  tableCellHead: { fontSize: 12, fontWeight: '700', color: C.textSub },
  footer: {
    flexDirection: 'row',
    padding: 14,
    gap: 12,
    backgroundColor: C.card,
    borderTopWidth: 1,
    borderTopColor: C.border,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    backgroundColor: C.card,
  },
  cancelBtnText: { color: C.text, fontWeight: '600', fontSize: 15 },
  saveBtn: {
    flex: 2,
    paddingVertical: 13,
    borderRadius: 10,
    backgroundColor: C.primary,
    alignItems: 'center',
  },
  saveBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  deviceModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 20,
  },
  deviceModalContent: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 20,
    gap: 14,
  },
  deviceModalTitle: { fontSize: 16, fontWeight: '700', color: C.primary },
});

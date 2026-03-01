import React, { useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView,
  TextInput, SafeAreaView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TARIFS } from '@/context/AppContext';

const C = {
  primary: '#1B2A4A',
  blue: '#2563EB',
  bg: '#F0F2F5',
  card: '#FFFFFF',
  border: '#E5E7EB',
  text: '#111827',
  textSub: '#6B7280',
};

function formatNum(val) {
  const n = val.replace(/\D/g, '');
  return n.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function parseNum(val) {
  return parseInt(val.replace(/\s/g, '')) || 0;
}

function addMonths(date, months) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

function fmtDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function KalkulyatorModal({ visible, onClose }) {
  const [selectedTarif, setSelectedTarif] = useState(TARIFS[0]);
  const [showTarifPicker, setShowTarifPicker] = useState(false);
  const [productSum, setProductSum] = useState('');
  const [initialPayment, setInitialPayment] = useState('');
  const [schedule, setSchedule] = useState([]);
  const [expandedIdx, setExpandedIdx] = useState(null);
  const [calculated, setCalculated] = useState(false);

  function handleCalculate() {
    const total = parseNum(productSum);
    const initial = parseNum(initialPayment);
    const months = selectedTarif.months;

    if (!total || total <= 0) return;
    if (initial >= total) return;
    if (!months || months <= 0) return;

    const remaining = total - initial;
    const monthlyPrincipal = remaining / months;
    const monthlyFee = remaining * 0.2 / months;
    const monthlyTotal = monthlyPrincipal + monthlyFee;

    const today = new Date();
    const items = Array.from({ length: months }, (_, i) => ({
      num: i + 1,
      date: fmtDate(addMonths(today, i + 1)),
      principal: monthlyPrincipal,
      fee: monthlyFee,
      total: monthlyTotal,
    }));

    setSchedule(items);
    setCalculated(true);
    setExpandedIdx(0);
  }

  function handleReset() {
    setProductSum('');
    setInitialPayment('');
    setSchedule([]);
    setCalculated(false);
    setExpandedIdx(null);
    setSelectedTarif(TARIFS[0]);
  }

  const monthlyTotal = useMemo(() => {
    if (!calculated || schedule.length === 0) return 0;
    return schedule[0].total;
  }, [calculated, schedule]);

  return (
    <Modal visible={visible} animationType="slide" statusBarTranslucent>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={22} color={C.text} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Kalkulyator</Text>
            <View style={{ width: 36 }} />
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
            <View style={styles.formCard}>
              <Text style={styles.fieldLabel}>Tarif</Text>
              <TouchableOpacity style={styles.tarifBtn} onPress={() => setShowTarifPicker(true)}>
                <Text style={styles.tarifBtnText}>{selectedTarif.label}</Text>
                <Ionicons name="chevron-down" size={18} color={C.textSub} />
              </TouchableOpacity>

              <Text style={styles.fieldLabel}>Mahsulot summasi</Text>
              <TextInput
                style={styles.input}
                placeholder="10 000 000"
                placeholderTextColor="#9CA3AF"
                value={productSum}
                onChangeText={(v) => setProductSum(formatNum(v))}
                keyboardType="numeric"
              />

              <Text style={styles.fieldLabel}>Boshlang'ich to'lov</Text>
              <TextInput
                style={styles.input}
                placeholder="3 000 000"
                placeholderTextColor="#9CA3AF"
                value={initialPayment}
                onChangeText={(v) => setInitialPayment(formatNum(v))}
                keyboardType="numeric"
              />

              <Text style={styles.fieldLabel}>Davr</Text>
              <View style={styles.davrBox}>
                <Text style={styles.davrText}>{selectedTarif.months}</Text>
              </View>

              <View style={styles.calcRow}>
                <TouchableOpacity style={styles.calcBtn} onPress={handleCalculate}>
                  <Text style={styles.calcBtnText}>Hisoblash</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
                  <Ionicons name="refresh-outline" size={20} color={C.textSub} />
                </TouchableOpacity>
              </View>
            </View>

            {calculated && schedule.length > 0 && (
              <View style={styles.resultsCard}>
                <Text style={styles.resultsTitle}>TO'LOV SANASI</Text>

                {schedule.map((item, idx) => (
                  <View key={item.num} style={styles.scheduleItem}>
                    <TouchableOpacity
                      style={styles.scheduleItemHeader}
                      onPress={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                      activeOpacity={0.7}
                    >
                      <View style={styles.scheduleIconWrap}>
                        <Ionicons
                          name={expandedIdx === idx ? 'chevron-up' : 'chevron-down'}
                          size={16}
                          color="#fff"
                        />
                      </View>
                      <View style={styles.scheduleItemLeft}>
                        <Text style={styles.scheduleDate}>{item.date}</Text>
                        <Text style={styles.scheduleMonthly}>
                          Oylik to'lov miqdori: {Math.round(item.total).toLocaleString('ru-RU')} so'm
                        </Text>
                      </View>
                    </TouchableOpacity>

                    {expandedIdx === idx && (
                      <View style={styles.scheduleTable}>
                        <View style={styles.tableRow}>
                          <Text style={styles.tLabel}>№</Text>
                          <Text style={styles.tValue}>{item.num}</Text>
                        </View>
                        <View style={styles.tableRow}>
                          <Text style={styles.tLabel}>Sana</Text>
                          <Text style={styles.tValue}>{item.date}</Text>
                        </View>
                        <View style={styles.tableRow}>
                          <Text style={styles.tLabel}>Mahsulot summasi</Text>
                          <Text style={styles.tValue}>
                            {(parseNum(productSum) / schedule.length).toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} so'm
                          </Text>
                        </View>
                        <View style={styles.tableRow}>
                          <Text style={styles.tLabel}>Qismi</Text>
                          <Text style={styles.tValue}>
                            {item.fee.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} so'm
                          </Text>
                        </View>
                        <View style={[styles.tableRow, styles.tableRowLast]}>
                          <Text style={[styles.tLabel, { fontWeight: '700' }]}>Jami</Text>
                          <Text style={[styles.tValue, { fontWeight: '700', color: C.primary }]}>
                            {Math.round(item.total).toLocaleString('ru-RU')} so'm
                          </Text>
                        </View>
                      </View>
                    )}
                  </View>
                ))}
              </View>
            )}

            <View style={{ height: 30 }} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>

      {showTarifPicker && (
        <Modal transparent animationType="fade" visible={showTarifPicker}>
          <TouchableOpacity style={styles.pickerOverlay} activeOpacity={1} onPress={() => setShowTarifPicker(false)}>
            <View style={styles.pickerSheet}>
              <Text style={styles.pickerTitle}>Tarif tanlang</Text>
              {TARIFS.map((t) => (
                <TouchableOpacity
                  key={t.id}
                  style={[styles.pickerItem, selectedTarif.id === t.id && styles.pickerItemActive]}
                  onPress={() => { setSelectedTarif(t); setShowTarifPicker(false); }}
                >
                  <Text style={[styles.pickerItemText, selectedTarif.id === t.id && styles.pickerItemTextActive]}>
                    {t.label}
                  </Text>
                  {selectedTarif.id === t.id && <Ionicons name="checkmark" size={18} color={C.blue} />}
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>
      )}
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: C.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.card,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    gap: 10,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 18, fontWeight: '700', color: C.primary },
  scrollContent: { padding: 14, gap: 14 },

  formCard: {
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 3,
    borderWidth: 1,
    borderColor: C.border,
    gap: 4,
  },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: C.text, marginTop: 8, marginBottom: 4 },
  tarifBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    backgroundColor: '#FAFAFA',
  },
  tarifBtnText: { fontSize: 14, color: C.text, flex: 1 },
  input: {
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 14,
    color: C.text,
    backgroundColor: '#FAFAFA',
  },
  davrBox: {
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    backgroundColor: '#F3F4F6',
  },
  davrText: { fontSize: 14, color: C.textSub, fontWeight: '600' },
  calcRow: { flexDirection: 'row', gap: 10, marginTop: 10 },
  calcBtn: {
    flex: 1,
    backgroundColor: C.primary,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  calcBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  resetBtn: {
    width: 48,
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9FAFB',
  },

  resultsCard: {
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 3,
    borderWidth: 1,
    borderColor: C.border,
  },
  resultsTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: C.primary,
    textAlign: 'center',
    letterSpacing: 1,
    marginBottom: 14,
  },
  scheduleItem: {
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 10,
  },
  scheduleItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F9FAFB',
    gap: 12,
  },
  scheduleIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: C.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scheduleItemLeft: { flex: 1 },
  scheduleDate: { fontSize: 14, fontWeight: '700', color: C.text },
  scheduleMonthly: { fontSize: 12, color: C.textSub, marginTop: 2 },
  scheduleTable: { backgroundColor: C.card, paddingHorizontal: 14, paddingVertical: 6 },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  tableRowLast: { borderBottomWidth: 0 },
  tLabel: { fontSize: 13, color: C.textSub, flex: 1 },
  tValue: { fontSize: 13, color: C.text, flex: 1, textAlign: 'right' },

  pickerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 20,
  },
  pickerSheet: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 16,
    gap: 4,
  },
  pickerTitle: { fontSize: 16, fontWeight: '700', color: C.primary, marginBottom: 8 },
  pickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  pickerItemActive: { backgroundColor: '#EFF6FF' },
  pickerItemText: { fontSize: 14, color: C.text },
  pickerItemTextActive: { color: C.blue, fontWeight: '600' },
});

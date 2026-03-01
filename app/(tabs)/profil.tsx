import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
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

const USER = {
  name: 'Abdullayev Jamshid',
  role: 'Menejer',
  phone: '+998 90 123 45 67',
  email: 'jamshid@limitnasiya.uz',
  branch: 'Toshkent filiali',
  id: 'EMP-2024-001',
};

function MenuItem({ icon, label, subtitle = null, onPress, danger = false }) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.menuIconWrap, danger && { backgroundColor: '#FEF2F2' }]}>
        <Ionicons name={icon} size={20} color={danger ? C.red : C.primary} />
      </View>
      <View style={styles.menuText}>
        <Text style={[styles.menuLabel, danger && { color: C.red }]}>{label}</Text>
        {subtitle ? <Text style={styles.menuSubtitle}>{subtitle}</Text> : null}
      </View>
      <Ionicons name="chevron-forward" size={16} color="#D1D5DB" />
    </TouchableOpacity>
  );
}

export default function ProfilScreen() {

  function handleLogout() {
    Alert.alert('Chiqish', 'Tizimdan chiqmoqchimisiz?', [
      { text: 'Bekor', style: 'cancel' },
      { text: 'Ha, chiqish', style: 'destructive', onPress: () => Alert.alert('Xabar', 'Demo rejimda tizimdan chiqish mavjud emas') },
    ]);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profil</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileCard}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {USER.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </Text>
            </View>
            <View style={styles.onlineDot} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{USER.name}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>{USER.role}</Text>
            </View>
          </View>
          <View style={styles.profileDetails}>
            <View style={styles.detailRow}>
              <Ionicons name="business-outline" size={14} color={C.textSub} />
              <Text style={styles.detailText}>{USER.branch}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="call-outline" size={14} color={C.textSub} />
              <Text style={styles.detailText}>{USER.phone}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="mail-outline" size={14} color={C.textSub} />
              <Text style={styles.detailText}>{USER.email}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="card-outline" size={14} color={C.textSub} />
              <Text style={styles.detailText}>ID: {USER.id}</Text>
            </View>
          </View>
        </View>

        <View style={[styles.menuCard, { marginTop: 4 }]}>
          <MenuItem
            icon="log-out-outline"
            label="Tizimdan chiqish"
            onPress={handleLogout}
            danger
          />
        </View>

        <Text style={styles.footerText}>
          Limit Nasiya © 2026{'\n'}Barcha huquqlar himoyalangan
        </Text>
      </ScrollView>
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
  scrollContent: { padding: 14, gap: 12, paddingBottom: 30 },

  profileCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 5,
    elevation: 3,
    borderWidth: 1,
    borderColor: C.border,
  },
  avatarWrap: { position: 'relative', marginBottom: 10 },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 26, fontWeight: '700', color: '#fff' },
  onlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: C.card,
  },
  profileInfo: { alignItems: 'center', marginBottom: 12 },
  profileName: { fontSize: 18, fontWeight: '700', color: C.text, marginBottom: 6 },
  roleBadge: {
    backgroundColor: C.blueBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  roleText: { fontSize: 12, color: C.blue, fontWeight: '600' },
  profileDetails: { width: '100%', gap: 6 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  detailText: { fontSize: 13, color: C.textSub },

  menuCard: {
    backgroundColor: C.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 12,
  },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F0F2F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuText: { flex: 1 },
  menuLabel: { fontSize: 14, fontWeight: '600', color: C.text },
  menuSubtitle: { fontSize: 12, color: C.textSub, marginTop: 1 },
  menuDivider: { height: 1, backgroundColor: C.border, marginLeft: 62 },

  footerText: { textAlign: 'center', fontSize: 12, color: C.textSub, lineHeight: 18, marginTop: 8 },
});

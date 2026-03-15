import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const STATUS_CONFIG = {
  tekshiruv: { label: "Identifikatsiya tekshiruvida", bg: '#FFF3E0', color: '#C84B00', dot: '#F97316' },
  shaxs_tasdiq: { label: "Shaxsni tasdiqlash kutilmoqda", bg: '#EFF6FF', color: '#1D4ED8', dot: '#3B82F6' },
  karta_birik: { label: "Karta biriktirilish kutilmoqda", bg: '#F5F3FF', color: '#6D28D9', dot: '#8B5CF6' },
  tasdiqlandi: { label: "Tasdiqlandi", bg: '#ECFDF5', color: '#065F46', dot: '#10B981' },
  bekor: { label: "Bekor qilindi", bg: '#FEF2F2', color: '#991B1B', dot: '#EF4444' },
  rad_etildi: { label: "Bekor qilindi", bg: '#FEF2F2', color: '#991B1B', dot: '#EF4444' },
  identifikatsiya: { label: "Identifikatsiya tekshiruvida", bg: '#E0F2FE', color: '#0369A1', dot: '#0EA5E9' },
};

interface StatusBadgeProps {
  status: any;
  label?: string;
  compact?: boolean;
}

export default function StatusBadge({ status, label, compact = false }: StatusBadgeProps) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.tekshiruv;
  const displayText = label || cfg.label || status;

  return (
    <View style={[styles.badge, { backgroundColor: cfg.bg }, compact && styles.badgeCompact]}>
      <View style={[styles.dot, { backgroundColor: cfg.dot }, compact && styles.dotCompact]} />
      <Text
        style={[styles.label, { color: cfg.color }, compact && styles.labelCompact]}
        numberOfLines={1}
        ellipsizeMode="tail"
      >
        {displayText}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  badgeCompact: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
    maxWidth: '100%',
  },
  dot: { width: 7, height: 7, borderRadius: 4, marginRight: 5 },
  dotCompact: { width: 6, height: 6, marginRight: 4, flexShrink: 0 },
  label: { fontSize: 11, fontWeight: '600' },
  labelCompact: { fontSize: 10, flexShrink: 1 },
});

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Brand } from '@/constants/theme';

type Props = {
  label: string;
  value: string | number;
  sub?: string;
  icon?: string; // MaterialCommunityIcons name
  iconColor?: string;
  progress?: number; // 0-1
};

const StatCard: React.FC<Props> = ({ label, value, sub, icon, iconColor = Brand.accent, progress }) => {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        {icon ? (
          <MaterialCommunityIcons name={icon as any} size={20} color={iconColor} style={styles.icon} />
        ) : null}
        <Text style={styles.label}>{label}</Text>
      </View>

      <Text style={styles.value}>{value}</Text>
      {sub ? <Text style={styles.sub}>{sub}</Text> : null}

      {typeof progress === 'number' ? (
        <View style={styles.progressWrap}>
          <View style={[styles.progressBar, { width: `${Math.min(100, Math.round(progress * 100))}%` }]} />
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0F1724',
    borderRadius: 14,
    padding: 12,
    minWidth: 110,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  icon: { fontSize: 18, color: Brand.accent },
  label: { color: '#9CA3AF', fontSize: 12 },
  value: { color: '#fff', fontSize: 20, fontWeight: '800', marginTop: 4 },
  sub: { color: '#9CA3AF', fontSize: 12, marginTop: 6 },
  progressWrap: { marginTop: 10, height: 6, backgroundColor: '#0B0C0E', borderRadius: 6, overflow: 'hidden' },
  progressBar: { height: 6, backgroundColor: Brand.accent },
});

export default StatCard;

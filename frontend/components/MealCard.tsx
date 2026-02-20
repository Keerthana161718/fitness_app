import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Brand } from '@/constants/theme';

type Props = {
  name: string;
  calories?: number;
  subtitle?: string;
};

const MealCard: React.FC<Props> = ({ name, calories, subtitle }) => {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.leftIcon}>
          <MaterialCommunityIcons name="apple" size={20} color={Brand.accent} />
        </View>
        <View style={{ flex: 1, marginLeft: 12 }}>
          {subtitle ? <Text style={styles.small}>{subtitle}</Text> : null}
          <Text style={styles.name}>{name}</Text>
          <View style={styles.tagsRow}>
            <View style={styles.tag}><Text style={styles.tagText}>Oats</Text></View>
            <View style={styles.tag}><Text style={styles.tagText}>Whey Protein</Text></View>
          </View>
        </View>
        {typeof calories === 'number' ? <Text style={styles.cal}>{calories}</Text> : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#0F1724', borderRadius: 12, padding: 12, marginVertical: 6 },
  row: { flexDirection: 'row', alignItems: 'center' },
  leftIcon: { width: 46, height: 46, borderRadius: 12, backgroundColor: 'rgba(255,74,45,0.08)', borderWidth: 1, borderColor: 'rgba(255,74,45,0.12)', alignItems: 'center', justifyContent: 'center' },
  name: { color: '#fff', fontWeight: '800', fontSize: 16, marginTop: 2 },
  small: { color: Brand.accent, fontWeight: '700', marginBottom: 4 },
  cal: { color: '#fff', fontWeight: '700' },
  tagsRow: { flexDirection: 'row', marginTop: 8 },
  tag: { backgroundColor: '#101216', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, marginRight: 6 },
  tagText: { color: '#9CA3AF', fontSize: 12 }
});

export default MealCard;

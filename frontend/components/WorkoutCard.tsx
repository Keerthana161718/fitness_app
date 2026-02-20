import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Brand } from '@/constants/theme';

type Props = {
  title: string;
  duration?: string;
  calories?: number;
  level?: string;
  tags?: string[];
  onPress?: () => void;
};

const WorkoutCard: React.FC<Props> = ({ title, duration, calories, level, tags = [], onPress }) => {
  const levelColor = level === 'Beginner' ? '#34D399' : level === 'Intermediate' ? '#FBBF24' : Brand.accent;

  const Card = (
    <View style={styles.card}>
      <View style={styles.rowTop}>
        <View style={styles.leftIcon}>
          <MaterialCommunityIcons name="dumbbell" size={20} color={Brand.accent} />
        </View>

        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.title}>{title}</Text>

          <View style={styles.metaRow}>
            {duration ? (
              <View style={styles.metaItem}>
                <MaterialCommunityIcons name="clock-outline" size={14} color="#9CA3AF" style={{ marginRight: 6 }} />
                <Text style={styles.duration}>{duration}</Text>
              </View>
            ) : null}

            {typeof calories === 'number' ? (
              <View style={styles.metaItem}>
                <MaterialCommunityIcons name="fire" size={14} color="#9CA3AF" style={{ marginRight: 6 }} />
                <Text style={styles.duration}>{calories} cal</Text>
              </View>
            ) : null}

            {tags.length ? (
              <View style={styles.tagsRow}>
                {tags.slice(0, 3).map((t, i) => (
                  <View key={i} style={styles.tag}><Text style={styles.tagText}>{t}</Text></View>
                ))}
                {tags.length > 3 ? <View style={styles.tag}><Text style={styles.tagText}>+{tags.length - 3}</Text></View> : null}
              </View>
            ) : null}
          </View>
        </View>

        <View style={styles.rightCol}>
          {level ? <Text style={[styles.level, { color: levelColor }]}>{level}</Text> : null}
          <MaterialCommunityIcons name="chevron-right" size={18} color="#9CA3AF" />
        </View>
      </View>
    </View>
  );

  if (onPress) return <Pressable onPress={onPress}>{Card}</Pressable>;
  return Card;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0D1114',
    borderRadius: 14,
    padding: 14,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },
  rowTop: { flexDirection: 'row', alignItems: 'center' },
  leftIcon: { width: 44, height: 44, borderRadius: 10, backgroundColor: 'rgba(255,74,45,0.08)', borderWidth: 1, borderColor: 'rgba(255,74,45,0.12)', alignItems: 'center', justifyContent: 'center' },
  title: { color: '#fff', fontSize: 16, fontWeight: '700' },
  level: { fontWeight: '700', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, backgroundColor: '#16181A', marginBottom: 6 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 8, flexWrap: 'wrap' },
  metaItem: { flexDirection: 'row', alignItems: 'center', marginRight: 12 },
  duration: { color: '#9CA3AF', marginRight: 10, fontSize: 12 },
  rightCol: { alignItems: 'flex-end', justifyContent: 'space-between', marginLeft: 12 },
  tagsRow: { flexDirection: 'row', gap: 6 },
  tag: { backgroundColor: '#101216', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, marginRight: 6 },
  tagText: { color: '#9CA3AF', fontSize: 12 },
});

export default WorkoutCard;

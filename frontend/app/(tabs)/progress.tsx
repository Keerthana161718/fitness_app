import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Brand } from '@/constants/theme';
import { progress as fallbackProgress } from '../data/mockData';
import API from '@/utils/auth';
import ProgressChart from '@/components/ProgressChart';
import GradientCard from '@/components/GradientCard';
import StatCard from '@/components/StatCard';

export default function ProgressScreen() {
  const [progress, setProgress] = useState(fallbackProgress);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await API.get('/progress');
        if (mounted && res.data) setProgress(res.data);
      } catch (err) {
        // keep fallback
      }
    })();
    return () => { mounted = false };
  }, []);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.container}>
      <Text style={styles.title}>Progress</Text>
      <Text style={styles.subtitle}>Track your transformation</Text>

      <View style={styles.statsRow}>
        <StatCard icon={'scale-bathroom'} label="Weight" value={`${progress.weight} kg`} sub={`↘ ${'-3.5'}kg`} />
        <StatCard icon={'target'} label="Body Fat" value={`${progress.bodyFat}%`} sub={`↘ ${'-2'}%`} />
        <StatCard icon={'arm-flex'} label="Muscle Mass" value={`${progress.muscleMass} kg`} sub={`↗ ${'+1.5'}kg`} />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}><MaterialCommunityIcons name="chart-line" size={20} color={Brand.accent} style={{ marginRight: 8 }} /><Text style={styles.sectionTitle}>Weight Journey</Text></View>
        <View style={styles.chartWrap}>
          <ProgressChart values={progress.history} color={Brand.accent} />
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}><MaterialCommunityIcons name="trophy-outline" size={20} color={Brand.accent} style={{ marginRight: 8 }} /><Text style={styles.sectionTitle}>Achievements</Text></View>
        <View style={styles.achGrid}>
          {progress.achievements.map((a, i) => (
            <View key={a.id} style={styles.ach}>
              <Text style={{ color: '#fff', fontWeight: '700' }}>{a.title}</Text>
              <Text style={{ color: '#9CA3AF' }}>{i % 2 === 0 ? 'Unlocked' : 'Locked'}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { backgroundColor: '#07080A', paddingTop: 18 },
  container: { padding: 16, paddingBottom: 40 },
  title: { color: '#fff', fontSize: 28, fontWeight: '900', marginBottom: 4 },
  subtitle: { color: '#9CA3AF', marginBottom: 12 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  section: { marginTop: 18 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: '800', marginBottom: 8 },
  chartWrap: { backgroundColor: '#0F1724', borderRadius: 12, padding: 12 },
  achGrid: { marginTop: 12, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  ach: { backgroundColor: '#0F1724', padding: 12, borderRadius: 12, width: '48%', marginVertical: 6 },
});

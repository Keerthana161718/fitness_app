import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import GradientCard from '@/components/GradientCard';
import { Brand } from '@/constants/theme';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { workouts as fallbackWorkouts } from '../data/mockData';
import API from '@/utils/auth';
import WorkoutCard from '@/components/WorkoutCard';

export default function WorkoutsScreen() {
  const [workouts, setWorkouts] = useState(fallbackWorkouts);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await API.get('/workouts');
        if (mounted && Array.isArray(res.data) && res.data.length) setWorkouts(res.data);
      } catch (err) {
        // keep fallback data
      }
    })();
    return () => { mounted = false; };
  }, []);

  const featured = workouts.find(w => w.featured);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.container}>
      <Text style={styles.headerTitle}>Workout Plans</Text>
      <Text style={styles.headerSub}>Choose your fire for today</Text>

      {featured ? (
        <GradientCard
          title={featured.title}
          subtitle={featured.desc || `${featured.duration || ''} · ${featured.calories || ''} cal`}
          badge="Featured"
          ctaLabel="Start Workout"
          onCtaPress={() => {}}
          colors={Brand.gradient}
          variant="large"
        />
      ) : null}

      <View style={styles.sectionHeader}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <MaterialCommunityIcons name="bolt" size={20} color={Brand.accent} style={{ marginRight: 8 }} />
          <Text style={styles.sectionTitle}>Today Workouts</Text>
        </View>
      </View>

      <View>
        {workouts.filter(w => !w.featured).map(w => (
          <WorkoutCard
            key={w.id}
            title={w.title}
            duration={w.duration}
            calories={w.calories}
            level={w.level}
            tags={w.tags || []}
          />
        ))}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { backgroundColor: '#07080A', paddingTop: 18 },
  container: { padding: 16, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  greeting: { color: '#9CA3AF' },
  name: { color: '#fff', fontSize: 20, fontWeight: '800' },
  emoji: { color: Brand.accent },
  topIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#0F1724' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: '900' },
  viewAll: { color: Brand.accent },
  activityWrap: { marginTop: 12, backgroundColor: '#0F1724', padding: 12, borderRadius: 12 },
  headerTitle: { color: '#fff', fontSize: 28, fontWeight: '900', marginBottom: 4 },
  headerSub: { color: '#9CA3AF', marginBottom: 12 },
});

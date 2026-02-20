import React, { useEffect, useState } from 'react';
import { ScrollView, View, StyleSheet, Text } from 'react-native';
import StatCard from '@/components/StatCard';
import WorkoutCard from '@/components/WorkoutCard';
import ProgressChart from '@/components/ProgressChart';
import GradientCard from '@/components/GradientCard';
import { user as fallbackUser, todayWorkouts as fallbackTodayWorkouts } from '../data/mockData';
import API from '@/utils/auth';
import { Brand } from '@/constants/theme';

export default function HomeScreen() {
  const [user, setUser] = useState(fallbackUser);
  const [todayWorkouts, setTodayWorkouts] = useState(fallbackTodayWorkouts);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [uRes, wRes] = await Promise.all([
          API.get('/user'),
          API.get('/workouts'),
        ]);
        if (mounted && uRes.data) setUser(uRes.data);
        if (mounted && Array.isArray(wRes.data) && wRes.data.length) {
          // derive today's workouts from returned workouts: pick first 3
          setTodayWorkouts(wRes.data.slice(0, 3));
        }
      } catch (err) {
        // keep fallbacks
      }
    })();
    return () => { mounted = false };
  }, []);
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>🔥 FlameFit</Text>
        <Text style={styles.greeting}>Good evening, {user.name}</Text>
      </View>

      <GradientCard title="Calories Burned" subtitle={`${user.caloriesToday} kcal`} />

      <View style={styles.statsRow}>
        <StatCard label="Workouts" value={user.workoutsThisWeek} sub="this week" />
        <StatCard label="Active" value={`${user.activeMinutes}m`} sub="today" />
        <StatCard label="Streak" value={`${user.streak}d`} sub="ongoing" />
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { fontWeight: '900' }]}>Today Workouts</Text>
        {todayWorkouts.map(w => (
          <WorkoutCard key={w.id} title={w.title} duration={w.duration} calories={w.calories} level={w.level} tags={w.tags} />
        ))}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { fontWeight: '900' }]}>Weekly Activity</Text>
        <View style={{ paddingVertical: 8 }}>
          <ProgressChart values={[20, 45, 30, 55, 40, 60, 50]} />
        </View>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { backgroundColor: '#0D0F1A', paddingTop: 18 },
  container: { padding: 16, paddingBottom: 40 },
  header: { marginBottom: 12 },
  logo: { color: Brand.accent, fontSize: 22, fontWeight: '800' },
  greeting: { color: '#fff', marginTop: 6 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  section: { marginTop: 18 },
  sectionTitle: { color: '#fff', marginBottom: 8, fontWeight: '900' },
});

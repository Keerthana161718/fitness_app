import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Pressable } from 'react-native';
import GradientCard from '@/components/GradientCard';
import { Brand } from '@/constants/theme';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { user as fallbackUser } from '../data/mockData';
import API from '@/utils/auth';
import { useRouter } from 'expo-router';
import StatCard from '@/components/StatCard';

export default function ProfileScreen() {
  const router = useRouter();
  const [user, setUser] = useState(fallbackUser);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await API.get('/user');
        if (mounted && res.data) setUser(res.data);
      } catch (err) {
        // fallback
      }
    })();
    return () => { mounted = false };
  }, []);
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.container}>
      <View style={styles.center}>
        <View style={styles.avatarWrap}>
          <View style={styles.avatar}><Text style={styles.avatarLetter}>{user.name[0]}</Text></View>
          <View style={styles.settingsDot} />
        </View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.tagline}>Fitness Warrior since {user?.createdAt ? new Date(user.createdAt).getFullYear() : 2024}</Text>
      </View>

      <View style={styles.statsRow}>
        <StatCard icon={'dumbbell'} label="Workouts" value={user.workoutsThisWeek} />
        <StatCard icon={'fire'} label="Streak" value={`${user.streak}`} />
        <StatCard icon={'food-apple'} label="Calories" value={`${user.caloriesToday}`} />
      </View>

      <GradientCard title="Go Premium" subtitle="Unlock all workout plans & diet tracking" ctaLabel="Upgrade Now" onCtaPress={() => {}} colors={Brand.gradient} />

      <View style={styles.settings}>
        <Pressable style={styles.row}><Text style={styles.rowTitle}>Notifications</Text><Text style={styles.rowSub}>Workout reminders</Text><MaterialCommunityIcons name="chevron-right" size={20} color="#9CA3AF" /></Pressable>
        <Pressable style={styles.row}><Text style={styles.rowTitle}>Privacy</Text><Text style={styles.rowSub}>Account settings</Text><MaterialCommunityIcons name="chevron-right" size={20} color="#9CA3AF" /></Pressable>
        <Pressable style={styles.row}><Text style={styles.rowTitle}>Help & Support</Text><Text style={styles.rowSub}>FAQ & Contact</Text><MaterialCommunityIcons name="chevron-right" size={20} color="#9CA3AF" /></Pressable>
      </View>

      <Pressable style={styles.signout} onPress={() => router.replace('/login')}>
        <Text style={{ color: '#FF6B00', fontWeight: '700' }}>Sign Out</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { backgroundColor: '#07080A', paddingTop: 18 },
  container: { padding: 16, paddingBottom: 40 },
  center: { alignItems: 'center', marginBottom: 16 },
  avatarWrap: { position: 'relative', marginBottom: 12 },
  avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#FF6B00', alignItems: 'center', justifyContent: 'center', shadowColor: '#FF6B00', shadowOpacity: 0.15, shadowRadius: 18, elevation: 6 },
  avatarLetter: { color: '#fff', fontWeight: '800', fontSize: 28 },
  settingsDot: { position: 'absolute', right: -6, bottom: 0, width: 34, height: 34, borderRadius: 18, backgroundColor: '#16181A', alignItems: 'center', justifyContent: 'center' },
  name: { color: '#fff', fontSize: 20, fontWeight: '800' },
  tagline: { color: '#9CA3AF', marginTop: 6 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginVertical: 12 },
  settings: { marginTop: 12 },
  row: { backgroundColor: '#0F1724', padding: 14, borderRadius: 12, marginVertical: 6, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  rowTitle: { color: '#fff', fontWeight: '700' },
  rowSub: { color: '#9CA3AF', marginTop: 6 },
  signout: { marginTop: 18, alignItems: 'center', padding: 12, borderRadius: 12, borderColor: '#2B2F34', borderWidth: 1 },
});

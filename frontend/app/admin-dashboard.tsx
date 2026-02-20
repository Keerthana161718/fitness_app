import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import API, { removeToken } from '@/utils/auth';
import { useRouter } from 'expo-router';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await API.get('/admin/dashboard');
        if (mounted) setStats(res.data);
      } catch (err: any) {
        setError(err?.response?.data?.error || err.message || 'Failed to load');
      }
    })();
    return () => { mounted = false };
  }, []);

  const handleSignOut = async () => {
    await removeToken();
    router.replace('/login');
  };

  return (
    <View style={styles.page}>
      <Text style={styles.title}>Admin Dashboard</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {stats ? (
        <View style={styles.card}>
          <Text style={styles.stat}>Users: {stats.users}</Text>
          <Text style={styles.stat}>Workouts: {stats.workouts}</Text>
          <Text style={styles.stat}>Diets: {stats.diets}</Text>
          <Text style={styles.stat}>Progress entries: {stats.progress}</Text>
        </View>
      ) : (
        <Text style={styles.loading}>Loading…</Text>
      )}

      <Pressable style={styles.signout} onPress={handleSignOut}><Text style={{ color: '#FF6B00', fontWeight: '700' }}>Sign Out</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#07080A', padding: 20 },
  title: { color: '#fff', fontSize: 22, fontWeight: '800', marginBottom: 16 },
  card: { backgroundColor: '#0F1724', padding: 16, borderRadius: 12 },
  stat: { color: '#fff', fontSize: 16, marginBottom: 8 },
  loading: { color: '#9CA3AF' },
  error: { color: '#FF6B00', marginBottom: 8 },
  signout: { marginTop: 18, alignItems: 'center', padding: 12, borderRadius: 12, borderColor: '#2B2F34', borderWidth: 1 },
});

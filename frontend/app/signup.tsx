import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useRouter } from 'expo-router';
import { register, setToken, setUser } from '@/utils/auth';
import { Alert } from 'react-native';
import GradientCard from '@/components/GradientCard';
import { Brand } from '@/constants/theme';

export default function Signup() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function submit() {
    // attempt real signup with backend, fall back to app navigation on error
    (async () => {
      try {
        const data = await register({ name, email, password });
        if (data?.token) {
          await setToken(data.token);
          await setUser(data.user);
          router.replace('/');
        } else {
          // fallback navigation
          router.replace('/');
        }
      } catch (err: any) {
        Alert.alert('Signup failed', err?.response?.data?.error || err?.message || 'Unknown error');
      }
    })();
  }

  return (
    <View style={styles.page}>
      <Text style={styles.logo}>FlameFit</Text>
      <Text style={styles.title}>Create your account</Text>

      <View style={{ width: '100%' }}>
        <View style={styles.inputWrap}>
          <MaterialCommunityIcons name="account-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
          <TextInput placeholder="Full Name" placeholderTextColor="#9CA3AF" style={styles.input} value={name} onChangeText={setName} />
        </View>

        <View style={styles.inputWrap}>
          <MaterialCommunityIcons name="email-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
          <TextInput placeholder="Email" placeholderTextColor="#9CA3AF" style={styles.input} value={email} onChangeText={setEmail} />
        </View>

        <View style={styles.inputWrap}>
          <MaterialCommunityIcons name="lock-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
          <TextInput placeholder="Password" placeholderTextColor="#9CA3AF" style={styles.input} secureTextEntry value={password} onChangeText={setPassword} />
        </View>

        <GradientCard onCtaPress={submit} ctaLabel="Create Account" colors={Brand.gradient} showIcon={false} />
      </View>

      <Pressable onPress={() => router.push('/login')}>
        <Text style={styles.link}>Already have an account? Sign In</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#0D0F1A', alignItems: 'center', justifyContent: 'center', padding: 20, paddingTop: 28 },
  logo: { fontSize: 36, color: Brand.accent, fontWeight: '900', marginBottom: 6 },
  title: { color: '#9CA3AF', marginBottom: 18, fontSize: 16 },
  inputWrap: { width: '100%', flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F1724', borderRadius: 12, marginBottom: 12 },
  inputIcon: { paddingHorizontal: 12 },
  input: { color: '#fff', paddingVertical: 14, paddingRight: 12, flex: 1 },
  link: { color: '#9CA3AF', marginTop: 18 },
});

import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Alert } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Brand } from '@/constants/theme';
import { useRouter } from 'expo-router';
import GradientCard from '@/components/GradientCard';
import { login, setToken, setUser } from '@/utils/auth';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function submit() {
    (async () => {
      try {
        setErrorMsg(null);
        const data = await login({ email, password });
        if (data?.token) {
          await setToken(data.token);
          await setUser(data.user);
          if (data.user?.isAdmin) {
            router.replace('/admin-dashboard' as any);
          } else {
            router.replace('/');
          }
        } else {
          router.replace('/');
        }
      } catch (err: any) {
        const serverMsg = err?.response?.data?.error;
        const isAuth = err?.response?.status === 401 || /invalid credentials/i.test(serverMsg || '');
        const shown = isAuth ? 'Invalid email or password' : (serverMsg || err?.message || 'An error occurred');
        // show both an Alert (native) and an inline message (works on web)
        try { Alert.alert('Login failed', shown); } catch (e) { /* ignore */ }
        setErrorMsg(shown);
      }
    })();
  }

  return (
    <View style={styles.page}>
      <Text style={styles.logo}>FlameFit</Text>
      <Text style={styles.title}>Welcome back, warrior</Text>

      <View style={{ width: '100%' }}>
        <View style={styles.inputWrap}>
          <MaterialCommunityIcons name="email-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
          <TextInput placeholder="Email" placeholderTextColor="#9CA3AF" style={styles.input} value={email} onChangeText={setEmail} />
        </View>

        <View style={styles.inputWrap}>
          <MaterialCommunityIcons name="lock-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
          <TextInput placeholder="Password" placeholderTextColor="#9CA3AF" style={styles.input} secureTextEntry value={password} onChangeText={setPassword} />
        </View>

        {errorMsg ? <Text style={{ color: '#FF6B00', marginBottom: 8 }}>{errorMsg}</Text> : null}
        <GradientCard onCtaPress={submit} ctaLabel="Sign In" colors={Brand.gradient} showIcon={false} />
      </View>

      <Pressable onPress={() => router.push('/signup')}>
        <Text style={styles.link}>Don't have an account? Sign up</Text>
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

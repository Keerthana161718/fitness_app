import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const TOKEN_KEY = 'gf_token';
const USER_KEY = 'gf_user';

export async function setToken(token: string) {
  await AsyncStorage.setItem(TOKEN_KEY, token);
}

export async function getToken() {
  return AsyncStorage.getItem(TOKEN_KEY);
}

export async function removeToken() {
  await AsyncStorage.removeItem(TOKEN_KEY);
}

export async function setUser(user: any) {
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
}

export async function getUser() {
  const v = await AsyncStorage.getItem(USER_KEY);
  return v ? JSON.parse(v) : null;
}

export async function removeUser() {
  await AsyncStorage.removeItem(USER_KEY);
}

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// attach token to requests when available
API.interceptors.request.use(async (config) => {
  try {
    const token = await AsyncStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (e) {
    // ignore
  }
  return config;
});

export async function register(payload: { name?: string; email: string; password: string }) {
  const res = await API.post('/auth/register', payload);
  return res.data; // { user, token }
}

export async function login(payload: { email: string; password: string }) {
  const res = await API.post('/auth/login', payload);
  return res.data; // { user, token }
}

export default API;

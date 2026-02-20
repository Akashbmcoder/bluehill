import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const publicClient = axios.create({
  baseURL: `${API_BASE}/public`
});

export const authClient = axios.create({
  baseURL: `${API_BASE}/auth`
});

export const adminClient = axios.create({
  baseURL: `${API_BASE}/admin`
});

adminClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('bluehill_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

import axios from 'axios';

export const API = axios.create({
  baseURL: 'https://pro.vovota.bi/api',
});

// Attach token
API.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('access');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});


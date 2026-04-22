import axios from 'axios';

// The local development API port
const API_BASE_URL = 'http://localhost:5237/api/v1/';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

api.interceptors.response.use((response) => response, (error) => {
  if (error.response && error.response.status === 401) {
    localStorage.removeItem('token');
    // We can window.location.href = '/login' here or let React Router handle it via Auth wrapper
    window.location.href = '/login';
  }
  return Promise.reject(error);
});

export default api;

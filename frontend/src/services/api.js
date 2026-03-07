import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const feeAPI = {
  getBalance: () => api.get('/fees/balance'),
  deposit: (data) => api.post('/fees/deposit', data),
  withdraw: (data) => api.post('/fees/withdraw', data),
  getTransactions: () => api.get('/fees/transactions'),
};

export const academicAPI = {
  getGrades: () => api.get('/academic/grades'),
  getAttendance: () => api.get('/academic/attendance'),
  getTimetable: () => api.get('/academic/timetable'),
};

export default api;

import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' }
});

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
};

export const loginRequest = (data) => api.post('/auth/login', data);
export const registerRequest = (data) => api.post('/auth/register', data);
export const getProfile = () => api.get('/users/me');
export const updateProfile = (data) => api.put('/users/me', data);
export const getSnapshot = () => api.get('/users/snapshot');
export const getExercises = (muscle) => api.get('/exercises', { params: { muscle } });
export const addProgress = (data) => api.post('/progress', data);
export const getProgress = () => api.get('/progress');
export const generateWorkout = () => api.post('/plans/generate');
export const getWorkout = () => api.get('/plans');
export const generateMeal = (data) => api.post('/meals/generate', data);
export const getMeal = () => api.get('/meals');
export const getChatHistory = () => api.get('/chat');
export const sendChatMessage = (data) => api.post('/chat', data);
export const getAdminUsers = () => api.get('/admin/users');
export const getAdminAnalytics = () => api.get('/admin/analytics');
export const addAdminExercise = (data) => api.post('/admin/exercises', data);

import axios from 'axios';

const api = axios.create({
  baseURL: '/api', // Vite proxy to localhost:5000
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// We map the old function names to the NEW backend endpoints
export const addProduct = (data) => api.post(`/products/`, data);
export const processSale = (data) => api.post(`/sales/`, data);
export const getSalesReport = () => api.get(`/reports/sales/`);

export const getProducts = () => api.get(`/products/list`);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

export const loginUser = (data) => api.post(`/auth/login`, data);
export const getUsers = () => api.get(`/auth/users`);
export const addUser = (data) => api.post(`/auth/register`, data);
export const deleteUser = (id) => api.delete(`/auth/users/${id}`);

export default api;

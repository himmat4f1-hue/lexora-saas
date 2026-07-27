import axios from 'axios';
import { useAuthStore } from '../store/auth';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const { accessToken } = useAuthStore.getState();
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const { refreshToken } = useAuthStore.getState();

      if (refreshToken) {
        try {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh-token`, {
            refreshToken
          });
          const { accessToken, refreshToken: newRefreshToken } = response.data.data;
          useAuthStore.getState().setTokens(accessToken, newRefreshToken);
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return api(originalRequest);
        } catch (refreshError) {
          useAuthStore.getState().logout();
          window.location.href = '/login';
          return Promise.reject(refreshError);
        }
      }
    }

    return Promise.reject(error);
  }
);

export const authAPI = {
  signup: (data: any) => api.post('/auth/signup', data),
  signin: (data: any) => api.post('/auth/signin', data),
  logout: () => api.post('/auth/logout'),
  refreshToken: (refreshToken: string) =>
    api.post('/auth/refresh-token', { refreshToken })
};

export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data: any) => api.put('/users/profile', data),
  changePassword: (data: any) => api.post('/users/change-password', data),
  getSessions: () => api.get('/users/sessions')
};

export const servicesAPI = {
  getAll: () => api.get('/services'),
  getById: (id: string) => api.get(`/services/${id}`),
  useService: (id: string, data: any) => api.post(`/services/${id}/use`, data)
};

export const plansAPI = {
  getAll: () => api.get('/plans'),
  getCurrentSubscription: () => api.get('/plans/subscription/current')
};

export const walletAPI = {
  getBalance: () => api.get('/wallet'),
  getTransactions: (page: number = 1) =>
    api.get('/wallet/transactions', { params: { page } })
};

export const paymentsAPI = {
  createOrder: (data: any) => api.post('/payments/create-order', data),
  verify: (data: any) => api.post('/payments/verify', data)
};

export const notificationsAPI = {
  getAll: (page: number = 1) =>
    api.get('/notifications', { params: { page } }),
  markAsRead: (id: string) => api.put(`/notifications/${id}/read`),
  archive: (id: string) => api.put(`/notifications/${id}/archive`)
};

export const ticketsAPI = {
  create: (data: any) => api.post('/tickets', data),
  getAll: () => api.get('/tickets'),
  getById: (id: string) => api.get(`/tickets/${id}`),
  reply: (id: string, data: any) => api.post(`/tickets/${id}/reply`, data)
};

export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: (page: number = 1) =>
    api.get('/admin/users', { params: { page } }),
  getPayments: (page: number = 1) =>
    api.get('/admin/payments', { params: { page } }),
  getTickets: () => api.get('/admin/tickets'),
  getAuditLogs: () => api.get('/admin/audit-logs')
};

export default api;

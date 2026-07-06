import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  sendOTP: (phone: string) =>
    api.post('/auth/send-otp', { phone }),

  verifyOTP: (phone: string, otp: string, role: string) =>
    api.post('/auth/verify-otp', { phone, otp, role }),

  register: (data: any) =>
    api.post('/auth/register', data),

  getMe: () =>
    api.get('/auth/me')
};

// Users API
export const usersAPI = {
  getAll: (params?: any) =>
    api.get('/users', { params }),

  getById: (id: string) =>
    api.get(`/users/${id}`),

  update: (id: string, data: any) =>
    api.put(`/users/${id}`, data),

  delete: (id: string) =>
    api.delete(`/users/${id}`)
};

// Buildings API
export const buildingsAPI = {
  getAll: () =>
    api.get('/buildings'),

  getById: (id: string) =>
    api.get(`/buildings/${id}`),

  create: (data: any) =>
    api.post('/buildings', data),

  update: (id: string, data: any) =>
    api.put(`/buildings/${id}`, data)
};

// Units API
export const unitsAPI = {
  getAll: (params?: any) =>
    api.get('/units', { params }),

  getById: (id: string) =>
    api.get(`/units/${id}`),

  create: (data: any) =>
    api.post('/units', data),

  update: (id: string, data: any) =>
    api.put(`/units/${id}`, data),

  delete: (id: string) =>
    api.delete(`/units/${id}`)
};

// Charges API
export const chargesAPI = {
  getAll: (params?: any) =>
    api.get('/charges', { params }),

  getById: (id: string) =>
    api.get(`/charges/${id}`),

  create: (data: any) =>
    api.post('/charges', data),

  update: (id: string, data: any) =>
    api.put(`/charges/${id}`, data),

  pay: (id: string, data: any) =>
    api.put(`/charges/${id}/pay`, data),

  delete: (id: string) =>
    api.delete(`/charges/${id}`),

  getFinancialStats: () =>
    api.get('/charges/stats/financial')
};

// Maintenance API
export const maintenanceAPI = {
  getAll: (params?: any) =>
    api.get('/maintenance', { params }),

  getById: (id: string) =>
    api.get(`/maintenance/${id}`),

  create: (data: any) =>
    api.post('/maintenance', data),

  updateStatus: (id: string, data: any) =>
    api.put(`/maintenance/${id}/status`, data),

  assign: (id: string, assignedTo: string) =>
    api.put(`/maintenance/${id}/assign`, { assignedTo }),

  delete: (id: string) =>
    api.delete(`/maintenance/${id}`)
};

// Announcements API
export const announcementsAPI = {
  getAll: () =>
    api.get('/announcements'),

  getById: (id: string) =>
    api.get(`/announcements/${id}`),

  create: (data: any) =>
    api.post('/announcements', data),

  update: (id: string, data: any) =>
    api.put(`/announcements/${id}`, data),

  markAsRead: (id: string) =>
    api.put(`/announcements/${id}/read`),

  delete: (id: string) =>
    api.delete(`/announcements/${id}`)
};

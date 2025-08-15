import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_BASE = `${BACKEND_URL}/api`;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token expiration
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  register: (userData) => apiClient.post('/auth/register', userData),
  getProfile: () => apiClient.get('/auth/me'),
  updateProfile: (data) => apiClient.put('/auth/profile', data),
  logout: () => apiClient.post('/auth/logout')
};

// Projects API
export const projectsAPI = {
  getAll: (params = {}) => apiClient.get('/projects', { params }),
  getById: (id) => apiClient.get(`/projects/${id}`),
  create: (data) => apiClient.post('/projects', data),
  update: (id, data) => apiClient.put(`/projects/${id}`, data),
  delete: (id) => apiClient.delete(`/projects/${id}`),
  toggleVisibility: (id, isVisible) => apiClient.put(`/projects/${id}/visibility`, null, {
    params: { is_visible: isVisible }
  }),
  getStats: () => apiClient.get('/projects/stats/overview')
};

// Testimonials API
export const testimonialsAPI = {
  getAll: (params = {}) => apiClient.get('/testimonials', { params }),
  getById: (id) => apiClient.get(`/testimonials/${id}`),
  create: (data) => apiClient.post('/testimonials', data),
  update: (id, data) => apiClient.put(`/testimonials/${id}`, data),
  delete: (id) => apiClient.delete(`/testimonials/${id}`),
  toggleVisibility: (id, isVisible) => apiClient.put(`/testimonials/${id}/visibility`, null, {
    params: { is_visible: isVisible }
  })
};

// Services API
export const servicesAPI = {
  getAll: (params = {}) => apiClient.get('/services', { params }),
  getById: (id) => apiClient.get(`/services/${id}`),
  create: (data) => apiClient.post('/services', data),
  update: (id, data) => apiClient.put(`/services/${id}`, data),
  delete: (id) => apiClient.delete(`/services/${id}`),
  toggleStatus: (id, isActive) => apiClient.put(`/services/${id}/status`, null, {
    params: { is_active: isActive }
  })
};

// Contact API
export const contactAPI = {
  send: (data) => apiClient.post('/contact', data),
  getAll: (params = {}) => apiClient.get('/contact', { params }),
  getById: (id) => apiClient.get(`/contact/${id}`),
  updateStatus: (id, status) => apiClient.put(`/contact/${id}/status`, { status }),
  delete: (id) => apiClient.delete(`/contact/${id}`),
  getStats: () => apiClient.get('/contact/stats/overview')
};

// Admin API
export const adminAPI = {
  getStats: () => apiClient.get('/admin/stats'),
  getRecentActivity: () => apiClient.get('/admin/recent-activity'),
  getDashboardSummary: () => apiClient.get('/admin/dashboard-summary')
};

export default apiClient;
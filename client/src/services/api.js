import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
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

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  adminLogin: (email, password) =>
    api.post('/auth/admin/login', { email, password }),
  
  auPairLogin: (invitationToken) =>
    api.post('/auth/aupair/login', { invitationToken }),
  
  verifyToken: () =>
    api.get('/auth/verify'),
};

// Questionnaire API
export const questionnaireAPI = {
  getStructure: () =>
    api.get('/questionnaire/structure'),
  
  getResponses: () =>
    api.get('/questionnaire/responses'),
  
  saveResponses: (responses) =>
    api.post('/questionnaire/responses', { responses }),
  
  getProfile: () =>
    api.get('/questionnaire/profile'),
};

// Admin API
export const adminAPI = {
  getAuPairs: () =>
    api.get('/admin/aupairs'),
  
  getAuPairDetails: (id) =>
    api.get(`/admin/aupairs/${id}`),
  
  getChangeLogs: (page = 1, limit = 50) =>
    api.get(`/admin/changelogs?page=${page}&limit=${limit}`),
  
  getStatistics: () =>
    api.get('/admin/stats'),
  
  deleteAuPair: (id) =>
    api.delete(`/admin/aupairs/${id}`),
};

// Invitation API
export const invitationAPI = {
  generateLink: (expiresInDays) =>
    api.post('/invitation/generate', { expiresInDays }),
  
  getInvitationDetails: (token) =>
    api.get(`/invitation/${token}`),
  
  initializeAuPair: (token) =>
    api.post(`/invitation/${token}/initialize`),
  
  auPairLogin: (invitationToken) =>
    api.post('/auth/aupair/login', { invitationToken }),
  
  getAllInvitations: (page = 1, limit = 50) =>
    api.get(`/invitation?page=${page}&limit=${limit}`),
  
  deleteInvitation: (token) =>
    api.delete(`/invitation/${token}`),
};

export default api;

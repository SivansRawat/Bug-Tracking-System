import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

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

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  getMe: () => api.get('/auth/me'),
};

export const bugAPI = {
  getAllBugs: (params = {}) => api.get('/bugs', { params }),
  getBug: (id) => api.get(`/bugs/${id}`),
  createBug: (bugData) => api.post('/bugs', bugData),
  updateBug: (id, bugData) => api.put(`/bugs/${id}`, bugData),
  deleteBug: (id) => api.delete(`/bugs/${id}`),
  getBugStats: () => api.get('/bugs/stats'),
};

export default api;
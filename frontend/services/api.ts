import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding the bearer token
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

// Response interceptor for handling 401/errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Optional: Handle token refresh logic here
    if (error.response && error.response.status === 401) {
      // Redirect to login or refresh token
      // window.location.href = '/auth';
    }
    return Promise.reject(error);
  }
);

export default api;

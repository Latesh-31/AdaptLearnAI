import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5001/api',
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true // Important for potential cookie-based auth or session management
});

// Request interceptor to attach JWT token from localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['x-auth-token'] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling common errors, e.g., token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Unauthorized - token might be expired or invalid
      console.log('Unauthorized request. Token might be expired or invalid.');
      // A more robust solution would involve a global context/state to trigger logout and redirect.
      // For now, we clear storage and let subsequent protected route checks handle the redirect.
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Note: Direct navigation here might not work consistently outside React component lifecycle.
      // Consider using a custom event or a context API for global navigation. 
    }
    return Promise.reject(error);
  }
);

export default api;
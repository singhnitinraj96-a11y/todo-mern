import axios from 'axios';

const api = axios.create({
  baseURL: 'https://todo-mern-api.onrender.com/api',
});

// Automatically attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const userStr = localStorage.getItem('todoUser');
    if (userStr) {
      const user = JSON.parse(userStr);
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;

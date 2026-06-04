import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

API.interceptors.request.use(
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

export const userAPI = {
  register: (data) => API.post('/user/register', data),
  login: (data) => API.post('/user/login', data),
  getProfile: () => API.get('/user/profile'),
};

export const activityAPI = {
  logPooja: (data) => API.post('/activity/log', data),
  getHistory: (userId) => API.get(`/activity/log/${userId}`),
};

export const inventoryAPI = {
  update: (data) => API.post('/inventory/update', data),
  get: (userId) => API.get(`/inventory/${userId}`),
};

export const festivalAPI = {
  getFestivals: (month, year) => API.get(`/festivals?month=${month}&year=${year}`),
  seed: (data) => API.post('/festivals/seed', data),
};

export const storeAPI = {
  createOrder: (data) => API.post('/store/create-order', data),
};

export const pilgrimageAPI = {
  getProgress: (userId) => API.get(`/pilgrimage/progress/${userId}`),
  updateProgress: (data) => API.post('/pilgrimage/progress', data),
};

export default API;
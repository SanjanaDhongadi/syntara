import axios from 'axios';

// Backend default port is 5000 (see /backend/.env.example)
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT to every request if present
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('syntara-token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// ── Auth ──
export async function registerUser(name, email, password) {
  const { data } = await api.post('/api/auth/register', { name, email, password });
  return data;
}

export async function loginUser(email, password) {
  const { data } = await api.post('/api/auth/login', { email, password });
  return data;
}

// ── Products ──
export async function fetchProducts(filters = {}) {
  const params = new URLSearchParams();
  if (filters.category) params.set('category', filters.category);
  if (filters.occasion) params.set('occasion', filters.occasion);
  if (filters.min_price) params.set('min_price', filters.min_price);
  if (filters.max_price) params.set('max_price', filters.max_price);
  if (filters.customizable) params.set('customizable', 'true');
  if (filters.search) params.set('search', filters.search);
  const { data } = await api.get(`/api/products?${params}`);
  return data;
}

export async function fetchProduct(id) {
  const { data } = await api.get(`/api/products/${id}`);
  return data;
}

// ── Orders ──
export async function placeOrder(order) {
  const { data } = await api.post('/api/orders', order);
  return data;
}

export async function fetchOrders(userId) {
  const { data } = await api.get(`/api/orders/${userId}`);
  return data;
}

// ── Gift Box ──
export async function validateGiftBox(box_size, item_ids) {
  const { data } = await api.post('/api/giftbox/validate', { box_size, item_ids });
  return data;
}

export async function placeGiftBoxOrder(order) {
  const { data } = await api.post('/api/giftbox/order', order);
  return data;
}

export default api;

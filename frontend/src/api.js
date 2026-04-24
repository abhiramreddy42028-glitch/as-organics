// In production, set VITE_API_URL to your Render backend URL
// e.g. https://as-organics-api.onrender.com
const BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

const authHeaders = (token) => ({
  'Content-Type': 'application/json',
  ...(token ? { Authorization: `Bearer ${token}` } : {})
});

// Auth
export const adminLogin = (username, password) =>
  fetch(`${BASE}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) }).then(r => r.json());

// Products (public)
export const getProducts = () => fetch(`${BASE}/products`).then(r => r.json());

// Products (admin)
export const createProduct = (data, token) =>
  fetch(`${BASE}/products`, { method: 'POST', headers: authHeaders(token), body: JSON.stringify(data) }).then(r => r.json());
export const updateProduct = (id, data, token) =>
  fetch(`${BASE}/products/${id}`, { method: 'PUT', headers: authHeaders(token), body: JSON.stringify(data) }).then(r => r.json());
export const deleteProduct = (id, token) =>
  fetch(`${BASE}/products/${id}`, { method: 'DELETE', headers: authHeaders(token) }).then(r => r.json());

// Lists
export const getLists = () => fetch(`${BASE}/lists`).then(r => r.json());
export const getList = (id) => fetch(`${BASE}/lists/${id}`).then(r => r.json());
export const createList = (name) =>
  fetch(`${BASE}/lists`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name }) }).then(r => r.json());
export const deleteList = (id) =>
  fetch(`${BASE}/lists/${id}`, { method: 'DELETE' }).then(r => r.json());

// Items
export const addItem = (listId, item) =>
  fetch(`${BASE}/lists/${listId}/items`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(item) }).then(r => r.json());
export const toggleItem = (id) =>
  fetch(`${BASE}/items/${id}/toggle`, { method: 'PATCH' }).then(r => r.json());
export const deleteItem = (id) =>
  fetch(`${BASE}/items/${id}`, { method: 'DELETE' }).then(r => r.json());
export const clearBought = (listId) =>
  fetch(`${BASE}/lists/${listId}/items/bought`, { method: 'DELETE' }).then(r => r.json());

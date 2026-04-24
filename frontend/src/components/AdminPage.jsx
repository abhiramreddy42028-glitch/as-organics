import React, { useState, useEffect } from 'react';
import { adminLogin, getProducts, createProduct, updateProduct, deleteProduct } from '../api';

const CATEGORIES = ['Fruits & Vegetables','Dairy','Meat & Seafood','Bakery','Beverages','Snacks','Frozen','Household','Personal Care','General'];

const EMOJI = {
  'Fruits & Vegetables': '🥦', 'Dairy': '🥛', 'Meat & Seafood': '🐟',
  'Bakery': '🍞', 'Beverages': '🍵', 'Snacks': '🌰',
  'Frozen': '❄️', 'Household': '🧴', 'Personal Care': '🌿', 'General': '🛒'
};

function TableImg({ src, category }) {
  const [err, setErr] = useState(false);
  if (!src || err) return <div className="table-img-fallback">{EMOJI[category] || '🌿'}</div>;
  return <img className="table-img" src={src} alt="" onError={() => setErr(true)} />;
}

export default function AdminPage({ onNavigate }) {
  const [token, setToken] = useState(() => localStorage.getItem('as_admin_token') || '');
  const [username, setUsername] = useState(() => localStorage.getItem('as_admin_user') || '');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [products, setProducts] = useState([]);
  const [prices, setPrices] = useState({});
  const [toast, setToast] = useState('');
  const [form, setForm] = useState({ name: '', category: 'Fruits & Vegetables', unit: 'kg', default_qty: 1, price: '', image_url: '' });

  const isLoggedIn = !!token;

  const fetchProducts = () => getProducts().then(data => {
    setProducts(data);
    const p = {};
    data.forEach(d => { p[d.id] = d.price || ''; });
    setPrices(p);
  });

  useEffect(() => { if (isLoggedIn) fetchProducts(); }, [isLoggedIn]);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    const res = await adminLogin(loginForm.username, loginForm.password);
    if (res.error) { setLoginError(res.error); return; }
    setToken(res.token);
    setUsername(res.username);
    localStorage.setItem('as_admin_token', res.token);
    localStorage.setItem('as_admin_user', res.username);
  };

  const handleLogout = () => {
    setToken(''); setUsername('');
    localStorage.removeItem('as_admin_token');
    localStorage.removeItem('as_admin_user');
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const res = await createProduct({ ...form, price: parseFloat(form.price) || 0 }, token);
    if (res.error) { showToast('❌ ' + res.error); return; }
    setForm({ name: '', category: 'Fruits & Vegetables', unit: 'kg', default_qty: 1, price: '', image_url: '' });
    fetchProducts();
    showToast('✅ Product added');
  };

  const handleSavePrice = async (id) => {
    const res = await updateProduct(id, { price: parseFloat(prices[id]) || 0 }, token);
    if (res.error) { showToast('❌ ' + res.error); return; }
    fetchProducts();
    showToast('✅ Price updated');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await deleteProduct(id, token);
    fetchProducts();
    showToast('🗑 Product removed');
  };

  if (!isLoggedIn) {
    return (
      <div className="page">
        <div className="admin-login">
          <div className="admin-login-icon">🌿</div>
          <h2>Admin Access</h2>
          <p>Sign in to manage products & pricing</p>
          <form className="login-form" onSubmit={handleLogin}>
            <input placeholder="Username" value={loginForm.username} onChange={e => setLoginForm(f => ({ ...f, username: e.target.value }))} required />
            <input type="password" placeholder="Password" value={loginForm.password} onChange={e => setLoginForm(f => ({ ...f, password: e.target.value }))} required />
            {loginError && <p className="login-error">{loginError}</p>}
            <button type="submit" className="login-btn">Sign In</button>
          </form>
          <p style={{ marginTop: 16, fontSize: '0.78rem', color: 'var(--muted)' }}>Login: abhi1234 / abhi1212@</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="admin-page">
        <button className="back-btn" onClick={() => onNavigate('shop')}>← Back to Shop</button>
        <div className="admin-header">
          <h2>Product Management</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Signed in as <strong>{username}</strong></span>
            <button className="logout-btn" onClick={handleLogout}>Sign Out</button>
          </div>
        </div>

        {/* Add product form */}
        <div className="admin-add-form">
          <h3>Add New Product</h3>
          <form onSubmit={handleAddProduct}>
            <div className="admin-form-grid">
              <input placeholder="Product name *" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
              <input placeholder="Unit (kg, pcs...)" value={form.unit} onChange={e => setForm(f => ({ ...f, unit: e.target.value }))} />
              <input type="number" placeholder="Default qty" min="1" value={form.default_qty} onChange={e => setForm(f => ({ ...f, default_qty: Number(e.target.value) }))} />
              <input type="number" placeholder="Price (₹)" min="0" step="1" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
              <input className="img-url-input" placeholder="Image URL (https://...)" value={form.image_url} onChange={e => setForm(f => ({ ...f, image_url: e.target.value }))} />
            </div>
            <button type="submit" className="admin-submit-btn">Add Product</button>
          </form>
        </div>

        {/* Products table */}
        <div className="admin-products-table">
          <h3>All Products ({products.length})</h3>
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Unit</th>
                <th>Price</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td><TableImg src={p.image_url} category={p.category} /></td>
                  <td style={{ fontWeight: 700, color: 'var(--forest)' }}>{p.name}</td>
                  <td style={{ color: 'var(--sage)', fontSize: '0.82rem' }}>{p.category}</td>
                  <td style={{ color: 'var(--muted)' }}>{p.unit}</td>
                  <td>
                    <div className="price-input-cell">
                      <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>₹</span>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={prices[p.id] ?? ''}
                        onChange={e => setPrices(prev => ({ ...prev, [p.id]: e.target.value }))}
                        onKeyDown={e => e.key === 'Enter' && handleSavePrice(p.id)}
                      />
                      <button className="save-price-btn" onClick={() => handleSavePrice(p.id)}>Save</button>
                    </div>
                  </td>
                  <td>
                    <button className="tbl-del-btn" onClick={() => handleDelete(p.id)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

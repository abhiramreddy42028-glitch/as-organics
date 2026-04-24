import React, { useState, useEffect } from 'react';
import { getLists, createList, deleteList } from './api';
import ShopPage from './components/ShopPage';
import ListDetail from './components/ListDetail';
import AdminPage from './components/AdminPage';

export default function App() {
  const [page, setPage] = useState('shop');
  const [prevPage, setPrevPage] = useState(null);
  const [lists, setLists] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [newListName, setNewListName] = useState('');

  const fetchLists = () => getLists().then(setLists);
  useEffect(() => { fetchLists(); }, []);

  const navigate = (to) => {
    setPrevPage(page);
    setPage(to);
  };

  const goBack = () => {
    if (prevPage) { setPage(prevPage); setPrevPage(null); }
    else setPage('shop');
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newListName.trim()) return;
    const list = await createList(newListName.trim());
    setNewListName('');
    setLists(prev => [list, ...prev]);
    setSelectedId(list.id);
  };

  const handleDelete = async (id) => {
    await deleteList(id);
    setLists(prev => prev.filter(l => l.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-brand" style={{ cursor: 'pointer' }} onClick={() => navigate('shop')}>
          <span className="header-logo">🌿</span>
          <div className="brand-name">
            <span className="brand-as">aS</span>
            <span className="brand-organics">Organics</span>
          </div>
        </div>
        <nav className="header-nav">
          <button className={`nav-btn ${page === 'shop' ? 'active' : ''}`} onClick={() => navigate('shop')}>🛍 Shop</button>
          <button className={`nav-btn ${page === 'lists' ? 'active' : ''}`} onClick={() => navigate('lists')}>📋 My Lists</button>
          <button className={`nav-btn admin-btn ${page === 'admin' ? 'active' : ''}`} onClick={() => navigate('admin')}>⚙️ Admin</button>
        </nav>
      </header>

      {page === 'shop' && <ShopPage onNavigate={navigate} />}

      {page === 'lists' && (
        <div className="lists-page">
          <aside className="sidebar">
            <button className="back-btn" onClick={() => navigate('shop')} style={{ marginBottom: 12 }}>← Back to Shop</button>
            <p className="sidebar-title">My Lists</p>
            <form onSubmit={handleCreate} className="new-list-form">
              <input value={newListName} onChange={e => setNewListName(e.target.value)} placeholder="New list..." />
              <button type="submit">+</button>
            </form>
            <ul className="list-nav">
              {lists.length === 0 && <li className="muted">No lists yet</li>}
              {lists.map(list => (
                <li key={list.id} className={selectedId === list.id ? 'active' : ''}>
                  <span onClick={() => setSelectedId(list.id)}>🛒 {list.name}</span>
                  <button className="del-btn" onClick={() => handleDelete(list.id)}>🗑</button>
                </li>
              ))}
            </ul>
          </aside>
          <main className="main-panel">
            {selectedId
              ? <ListDetail listId={selectedId} onBack={() => setSelectedId(null)} />
              : (
                <div className="empty-state">
                  <div className="empty-state-icon">🌱</div>
                  <p>Select a list or create one to start shopping</p>
                </div>
              )
            }
          </main>
        </div>
      )}

      {page === 'admin' && <AdminPage onNavigate={navigate} />}
    </div>
  );
}

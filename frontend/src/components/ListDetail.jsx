import React, { useState, useEffect } from 'react';
import { getList, addItem, toggleItem, deleteItem, clearBought } from '../api';

const CATEGORIES = ['General','Fruits & Vegetables','Dairy','Meat & Seafood','Bakery','Frozen','Beverages','Snacks','Household','Personal Care'];

const EMOJI = {
  'Fruits & Vegetables': '🥦', 'Dairy': '🥛', 'Meat & Seafood': '🐟',
  'Bakery': '🍞', 'Beverages': '🍵', 'Snacks': '🌰',
  'Frozen': '❄️', 'Household': '🧴', 'Personal Care': '🌿', 'General': '🛒'
};

function ItemImage({ name, imageUrl, category }) {
  const [err, setErr] = useState(false);
  const src = imageUrl || `https://source.unsplash.com/80x80/?${encodeURIComponent(name + ' organic')}`;
  if (err) return <div className="product-img-fallback">{EMOJI[category] || '🌿'}</div>;
  return <img className="product-img" src={src} alt={name} onError={() => setErr(true)} loading="lazy" />;
}

export default function ListDetail({ listId, onBack }) {
  const [list, setList] = useState(null);
  const [form, setForm] = useState({ name: '', category: 'General', quantity: 1, unit: '' });
  const [filter, setFilter] = useState('all');

  const fetchList = () => getList(listId).then(setList);
  useEffect(() => { fetchList(); }, [listId]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    await addItem(listId, form);
    setForm({ name: '', category: 'General', quantity: 1, unit: '' });
    fetchList();
  };

  if (!list) return <div className="loading">Loading your list...</div>;

  const items = list.items || [];
  const filtered = filter === 'all' ? items : filter === 'bought' ? items.filter(i => i.bought) : items.filter(i => !i.bought);
  const grouped = filtered.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});

  const total = items.length;
  const boughtCount = items.filter(i => i.bought).length;
  const progress = total > 0 ? Math.round((boughtCount / total) * 100) : 0;
  const totalCost = items.reduce((sum, i) => sum + (i.price ? i.price * i.quantity : 0), 0);

  return (
    <div className="list-detail">
      {onBack && <button className="back-btn" onClick={onBack}>← Back to Lists</button>}
      <div className="list-header">
        <h2>{list.name}</h2>
        <div className="stats">
          <span>{boughtCount}/{total} items</span>
          <div className="progress-bar"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
          <span>{progress}%</span>
          {totalCost > 0 && <span style={{ marginLeft: 8, color: 'var(--earth)', fontWeight: 700 }}>~₹{Math.round(totalCost)}</span>}
        </div>
      </div>

      <form onSubmit={handleAdd} className="add-item-form">
        <input placeholder="Item name..." value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
        <input type="number" min="1" value={form.quantity} onChange={e => setForm(f => ({ ...f, quantity: Number(e.target.value) }))} className="qty-input" />
        <input placeholder="Unit" value={form.unit} onChange={e => setForm(f => ({ ...f, unit: e.target.value }))} className="unit-input" />
        <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <button type="submit" className="add-btn">+ Add</button>
      </form>

      <div className="filter-bar">
        {['all', 'pending', 'bought'].map(f => (
          <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        {boughtCount > 0 && (
          <button className="clear-btn" onClick={async () => { await clearBought(listId); fetchList(); }}>Clear Bought</button>
        )}
      </div>

      <div className="items-list">
        {Object.keys(grouped).length === 0 && <p className="muted">No items here yet.</p>}
        {Object.entries(grouped).map(([category, catItems]) => (
          <div key={category} className="category-group">
            <h3 className="category-label">{EMOJI[category] || '🌿'} {category}</h3>
            {catItems.map(item => (
              <div key={item.id} className={`item-row ${item.bought ? 'bought' : ''}`}>
                <button className="check-btn" onClick={async () => { await toggleItem(item.id); fetchList(); }}>
                  {item.bought ? '✅' : '⬜'}
                </button>
                <ItemImage name={item.name} imageUrl={item.image_url} category={item.category} />
                <span className="item-name">{item.name}</span>
                {item.price > 0 && <span className="item-price">₹{Math.round(item.price)}</span>}
                <span className="item-qty">{item.quantity} {item.unit}</span>
                <button className="del-btn" onClick={async () => { await deleteItem(item.id); fetchList(); }}>✕</button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

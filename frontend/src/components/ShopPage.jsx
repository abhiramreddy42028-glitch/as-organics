import React, { useState, useEffect } from 'react';
import { getProducts, getLists, addItem, createList } from '../api';

const EMOJI = {
  'Fruits & Vegetables': '🥦', 'Dairy': '🥛', 'Meat & Seafood': '🐟',
  'Bakery': '🍞', 'Beverages': '🍵', 'Snacks': '🌰',
  'Frozen': '❄️', 'Household': '🧴', 'Personal Care': '🌿', 'General': '🛒'
};

function CartImg({ src, category }) {
  const [err, setErr] = useState(false);
  if (!src || err) return <div className="cart-item-img-fallback">{EMOJI[category] || '🌿'}</div>;
  return <img className="cart-item-img" src={src} alt="" onError={() => setErr(true)} />;
}

function ProductCard({ product, cartQty, onAdd, onRemove }) {
  const [imgErr, setImgErr] = useState(false);
  const selected = cartQty > 0;

  return (
    <div className={`product-card ${selected ? 'selected' : ''}`}>
      {selected && <div className="select-check">✓</div>}
      {product.image_url && !imgErr
        ? <img className="product-card-img" src={product.image_url} alt={product.name} onError={() => setImgErr(true)} loading="lazy" />
        : <div className="product-card-img-fallback">{EMOJI[product.category] || '🌿'}</div>
      }
      <div className="product-card-body">
        <div className="product-card-cat">{product.category}</div>
        <div className="product-card-name">{product.name}</div>
        <div className="product-card-footer">
          {product.price > 0
            ? <span className="product-price">₹{Math.round(product.price)}<span style={{ fontSize: '0.7rem', fontWeight: 400, color: 'var(--muted)' }}> /{product.unit}</span></span>
            : <span className="product-price-na">Price TBD</span>
          }
          {cartQty === 0
            ? <button className="add-to-list-btn" onClick={() => onAdd(product)}>+ Add</button>
            : (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button className="cart-qty-btn" onClick={() => onRemove(product)}>−</button>
                <span className="cart-qty-num">{cartQty}</span>
                <button className="cart-qty-btn" onClick={() => onAdd(product)}>+</button>
              </div>
            )
          }
        </div>
      </div>
    </div>
  );
}

export default function ShopPage({ onNavigate }) {
  const [products, setProducts] = useState([]);
  const [lists, setLists] = useState([]);
  const [activeCat, setActiveCat] = useState('All');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState({}); // { productId: qty }
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [showListPicker, setShowListPicker] = useState(false);
  const [newListName, setNewListName] = useState('');

  useEffect(() => {
    getProducts().then(setProducts);
    getLists().then(setLists);
  }, []);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filtered = products.filter(p => {
    const matchCat = activeCat === 'All' || p.category === activeCat;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };

  const addToCart = (product) => setCart(c => ({ ...c, [product.id]: (c[product.id] || 0) + 1 }));
  const removeFromCart = (product) => setCart(c => {
    const qty = (c[product.id] || 0) - 1;
    if (qty <= 0) { const n = { ...c }; delete n[product.id]; return n; }
    return { ...c, [product.id]: qty };
  });
  const clearCart = () => setCart({});

  const cartItems = Object.entries(cart)
    .map(([id, qty]) => ({ product: products.find(p => p.id === Number(id)), qty }))
    .filter(x => x.product);

  const cartCount = cartItems.reduce((s, x) => s + x.qty, 0);
  const subtotal = cartItems.reduce((s, x) => s + (x.product.price || 0) * x.qty, 0);
  const tax = subtotal * 0.18; // GST 18%
  const total = subtotal + tax;

  const handleAddToList = async (listId) => {
    for (const { product, qty } of cartItems) {
      await addItem(listId, {
        name: product.name,
        category: product.category,
        quantity: qty,
        unit: product.unit || ''
      });
    }
    setShowListPicker(false);
    clearCart();
    setCartOpen(false);
    showToast(`✅ ${cartCount} items added to list`);
  };

  const handleCreateAndAdd = async () => {
    if (!newListName.trim()) return;
    const list = await createList(newListName.trim());
    setLists(prev => [list, ...prev]);
    setNewListName('');
    await handleAddToList(list.id);
  };

  return (
    <div className="page">
      {/* Hero */}
      <div className="hero">
        <h1 className="hero-title">Fresh from <span>Nature</span></h1>
        <p className="hero-sub">100% organic · locally sourced · sustainably grown</p>
      </div>

      <div className="shop-page">
        {/* Search */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'center' }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍  Search organic products..."
            style={{
              flex: 1, maxWidth: 340, padding: '9px 14px',
              border: '1.5px solid var(--border)', borderRadius: 99,
              fontSize: '0.88rem', fontFamily: 'Lato, sans-serif',
              outline: 'none', background: 'rgba(255,255,255,0.85)'
            }}
          />
          {cartCount > 0 && (
            <button onClick={() => setCartOpen(true)} style={{
              background: 'var(--green)', color: 'white', border: 'none',
              borderRadius: 99, padding: '9px 18px', fontFamily: 'Lato, sans-serif',
              fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer'
            }}>
          🛒 View Cart ({cartCount})
            </button>
          )}
        </div>

        {/* Category tabs */}
        <div className="cat-tabs">
          {categories.map(c => (
            <button key={c} className={`cat-tab ${activeCat === c ? 'active' : ''}`} onClick={() => setActiveCat(c)}>
              {EMOJI[c] || '🌿'} {c}
            </button>
          ))}
        </div>

        <p className="section-sub">{filtered.length} products · {cartCount > 0 ? `${cartCount} in cart` : 'click + to add'}</p>

        {/* Product grid */}
        <div className="product-grid">
          {filtered.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              cartQty={cart[p.id] || 0}
              onAdd={addToCart}
              onRemove={removeFromCart}
            />
          ))}
        </div>
      </div>

      {/* Floating cart button */}
      {cartCount > 0 && (
        <button className="cart-fab" onClick={() => setCartOpen(true)}>
          🛒 Cart <span className="cart-badge">{cartCount}</span>
          <span style={{ fontSize: '0.85rem', opacity: 0.85 }}>₹{Math.round(total)}</span>
        </button>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <div className="cart-drawer" onClick={e => e.stopPropagation()}>
            <div className="cart-header">
              <h2>🛒 Your Cart</h2>
              <button className="cart-close" onClick={() => setCartOpen(false)}>✕</button>
            </div>

            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <span style={{ fontSize: '2.5rem' }}>🌱</span>
                <p>Your cart is empty</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cartItems.map(({ product, qty }) => (
                    <div key={product.id} className="cart-item">
                      <CartImg src={product.image_url} category={product.category} />
                      <div className="cart-item-info">
                        <div className="cart-item-name">{product.name}</div>
                        <div className="cart-item-unit">{product.unit}</div>
                      </div>
                      <div className="cart-qty-ctrl">
                        <button className="cart-qty-btn" onClick={() => removeFromCart(product)}>−</button>
                        <span className="cart-qty-num">{qty}</span>
                        <button className="cart-qty-btn" onClick={() => addToCart(product)}>+</button>
                      </div>
                      <div className="cart-item-price">
                        {product.price > 0 ? `₹${Math.round(product.price * qty)}` : '—'}
                      </div>
                      <button className="cart-remove" onClick={() => setCart(c => { const n = { ...c }; delete n[product.id]; return n; })}>✕</button>
                    </div>
                  ))}
                </div>

                {/* Bill summary */}
                <div className="cart-bill">
                  <div className="bill-row"><span>Subtotal ({cartCount} items)</span><span>₹{Math.round(subtotal)}</span></div>
                  <div className="bill-row"><span>GST (18%)</span><span>₹{Math.round(tax)}</span></div>
                  <div className="bill-row total"><span>Total</span><span>₹{Math.round(total)}</span></div>

                  <button className="checkout-btn" onClick={() => { setCartOpen(false); setShowListPicker(true); }}>
                    Add All to Shopping List
                  </button>
                  <button className="clear-cart-btn" onClick={clearCart}>Clear Cart</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* List picker modal */}
      {showListPicker && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 500
        }} onClick={() => setShowListPicker(false)}>
          <div style={{
            background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(12px)',
            borderRadius: 16, padding: 28, minWidth: 340, maxWidth: '90vw',
            boxShadow: 'var(--shadow-lg)'
          }} onClick={e => e.stopPropagation()}>
            <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.15rem', color: 'var(--forest)', marginBottom: 16 }}>
              Add <strong>{cartCount} items</strong> to which list?
            </p>
            {lists.map(l => (
              <button key={l.id} onClick={() => handleAddToList(l.id)} style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '11px 14px', marginBottom: 8, border: '1.5px solid var(--border)',
                borderRadius: 10, background: 'var(--cream)', cursor: 'pointer',
                fontFamily: 'Lato, sans-serif', fontSize: '0.9rem', color: 'var(--forest)',
                transition: 'border-color 0.2s, background 0.2s'
              }}
                onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--sage)'; e.currentTarget.style.background = 'var(--pale)'; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--cream)'; }}
              >
                🛒 {l.name}
              </button>
            ))}
            <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
              <input
                value={newListName}
                onChange={e => setNewListName(e.target.value)}
                placeholder="Or create new list..."
                style={{
                  flex: 1, padding: '9px 12px', border: '1.5px solid var(--border)',
                  borderRadius: 9, fontSize: '0.88rem', fontFamily: 'Lato, sans-serif',
                  outline: 'none', background: 'var(--cream)'
                }}
                onKeyDown={e => e.key === 'Enter' && handleCreateAndAdd()}
              />
              <button onClick={handleCreateAndAdd} style={{
                background: 'var(--green)', color: 'white', border: 'none',
                borderRadius: 9, padding: '9px 14px', cursor: 'pointer',
                fontFamily: 'Lato, sans-serif', fontWeight: 700, fontSize: '0.85rem'
              }}>Create</button>
            </div>
            <button onClick={() => setShowListPicker(false)} style={{
              marginTop: 12, width: '100%', background: 'none',
              border: '1.5px solid var(--border)', borderRadius: 9, padding: '8px',
              cursor: 'pointer', fontFamily: 'Lato, sans-serif', color: 'var(--muted)', fontSize: '0.85rem'
            }}>Cancel</button>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

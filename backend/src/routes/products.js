const express = require('express');
const router = express.Router();
const { getDb, run, all, get, insert } = require('../db');
const adminAuth = require('../middleware/adminAuth');

router.use(async (req, res, next) => { await getDb(); next(); });

// PUBLIC: get all products
router.get('/', (req, res) => {
  const products = all('SELECT * FROM products ORDER BY category, name');
  res.json(products);
});

// PUBLIC: get single product
router.get('/:id', (req, res) => {
  const product = get('SELECT * FROM products WHERE id = ?', [req.params.id]);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// ADMIN ONLY: add product
router.post('/', adminAuth, (req, res) => {
  const { name, category, unit, default_qty, price, image_url } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required' });
  const id = insert(
    'INSERT INTO products (name, category, unit, default_qty, price, image_url) VALUES (?,?,?,?,?,?)',
    [name, category || 'General', unit || 'pcs', default_qty || 1, price || 0, image_url || '']
  );
  const product = get('SELECT * FROM products WHERE id = ?', [id]);
  res.status(201).json(product);
});

// ADMIN ONLY: update product (including price)
router.put('/:id', adminAuth, (req, res) => {
  const product = get('SELECT * FROM products WHERE id = ?', [req.params.id]);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  const { name, category, unit, default_qty, price, image_url } = req.body;
  run(
    'UPDATE products SET name=?, category=?, unit=?, default_qty=?, price=?, image_url=? WHERE id=?',
    [
      name ?? product.name,
      category ?? product.category,
      unit ?? product.unit,
      default_qty ?? product.default_qty,
      price !== undefined ? price : product.price,
      image_url !== undefined ? image_url : product.image_url,
      req.params.id
    ]
  );
  res.json(get('SELECT * FROM products WHERE id = ?', [req.params.id]));
});

// ADMIN ONLY: delete product
router.delete('/:id', adminAuth, (req, res) => {
  const product = get('SELECT * FROM products WHERE id = ?', [req.params.id]);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  run('DELETE FROM products WHERE id = ?', [req.params.id]);
  res.json({ message: 'Product deleted' });
});

module.exports = router;

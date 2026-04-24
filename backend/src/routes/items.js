const express = require('express');
const router = express.Router();
const { getDb, run, all, get, insert } = require('../db');

router.use(async (req, res, next) => {
  await getDb();
  next();
});

// Add item to list
router.post('/lists/:listId/items', (req, res) => {
  const { name, category, quantity, unit } = req.body;
  if (!name) return res.status(400).json({ error: 'Item name is required' });
  const list = get('SELECT id FROM lists WHERE id = ?', [req.params.listId]);
  if (!list) return res.status(404).json({ error: 'List not found' });
  const id = insert(
    'INSERT INTO items (list_id, name, category, quantity, unit) VALUES (?, ?, ?, ?, ?)',
    [req.params.listId, name, category || 'General', quantity || 1, unit || '']
  );
  const item = get('SELECT * FROM items WHERE id = ?', [id]);
  res.status(201).json(item);
});

// Update item
router.put('/items/:id', (req, res) => {
  const { name, category, quantity, unit, bought } = req.body;
  const item = get('SELECT * FROM items WHERE id = ?', [req.params.id]);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  run(
    'UPDATE items SET name = ?, category = ?, quantity = ?, unit = ?, bought = ? WHERE id = ?',
    [
      name ?? item.name,
      category ?? item.category,
      quantity ?? item.quantity,
      unit ?? item.unit,
      bought !== undefined ? (bought ? 1 : 0) : item.bought,
      req.params.id
    ]
  );
  const updated = get('SELECT * FROM items WHERE id = ?', [req.params.id]);
  res.json(updated);
});

// Toggle bought status
router.patch('/items/:id/toggle', (req, res) => {
  const item = get('SELECT * FROM items WHERE id = ?', [req.params.id]);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  run('UPDATE items SET bought = ? WHERE id = ?', [item.bought ? 0 : 1, req.params.id]);
  const updated = get('SELECT * FROM items WHERE id = ?', [req.params.id]);
  res.json(updated);
});

// Delete item
router.delete('/items/:id', (req, res) => {
  const existing = get('SELECT id FROM items WHERE id = ?', [req.params.id]);
  if (!existing) return res.status(404).json({ error: 'Item not found' });
  run('DELETE FROM items WHERE id = ?', [req.params.id]);
  res.json({ message: 'Item deleted' });
});

// Clear bought items from a list
router.delete('/lists/:listId/items/bought', (req, res) => {
  run('DELETE FROM items WHERE list_id = ? AND bought = 1', [req.params.listId]);
  res.json({ message: 'Bought items cleared' });
});

module.exports = router;

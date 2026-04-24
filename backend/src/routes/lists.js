const express = require('express');
const router = express.Router();
const { getDb, run, all, get, insert } = require('../db');

// Ensure db is ready
router.use(async (req, res, next) => {
  await getDb();
  next();
});

// Get all lists
router.get('/', (req, res) => {
  const lists = all('SELECT * FROM lists ORDER BY created_at DESC');
  res.json(lists);
});

// Get single list with items
router.get('/:id', (req, res) => {
  const list = get('SELECT * FROM lists WHERE id = ?', [req.params.id]);
  if (!list) return res.status(404).json({ error: 'List not found' });
  const items = all('SELECT * FROM items WHERE list_id = ? ORDER BY category, name', [req.params.id]);
  res.json({ ...list, items });
});

// Create list
router.post('/', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required' });
  const id = insert('INSERT INTO lists (name) VALUES (?)', [name]);
  const list = get('SELECT * FROM lists WHERE id = ?', [id]);
  res.status(201).json(list);
});

// Update list name
router.put('/:id', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required' });
  run('UPDATE lists SET name = ? WHERE id = ?', [name, req.params.id]);
  const list = get('SELECT * FROM lists WHERE id = ?', [req.params.id]);
  if (!list) return res.status(404).json({ error: 'List not found' });
  res.json(list);
});

// Delete list
router.delete('/:id', (req, res) => {
  const existing = get('SELECT id FROM lists WHERE id = ?', [req.params.id]);
  if (!existing) return res.status(404).json({ error: 'List not found' });
  run('DELETE FROM items WHERE list_id = ?', [req.params.id]);
  run('DELETE FROM lists WHERE id = ?', [req.params.id]);
  res.json({ message: 'List deleted' });
});

module.exports = router;

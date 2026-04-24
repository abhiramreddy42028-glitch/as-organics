const express = require('express');
const router = express.Router();
const { getDb, get } = require('../db');

router.use(async (req, res, next) => { await getDb(); next(); });

// Simple login — returns a token (username:password base64, stateless)
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });
  const admin = get('SELECT * FROM admins WHERE username = ? AND password = ?', [username, password]);
  if (!admin) return res.status(401).json({ error: 'Invalid credentials' });
  const token = Buffer.from(`${username}:${password}`).toString('base64');
  res.json({ token, username });
});

module.exports = router;

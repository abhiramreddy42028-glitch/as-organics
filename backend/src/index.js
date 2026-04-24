const express = require('express');
const cors = require('cors');
const path = require('path');
const listsRouter = require('./routes/lists');
const itemsRouter = require('./routes/items');
const productsRouter = require('./routes/products');
const authRouter = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 4000;

// Allow all origins in production (Vercel frontend + local dev)
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// API routes
app.use('/api/auth', authRouter);
app.use('/api/products', productsRouter);
app.use('/api/lists', listsRouter);
app.use('/api', itemsRouter);

app.get('/api/health', (_req, res) => res.json({ status: 'ok', env: process.env.NODE_ENV }));

app.listen(PORT, () => {
  console.log(`Grocery API running on http://localhost:${PORT}`);
});

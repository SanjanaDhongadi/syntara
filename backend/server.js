require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { pool, initDB } = require('./db');
const { connectRedis, cacheInvalidate } = require('./redis');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const giftboxRoutes = require('./routes/giftbox');

const app = express();
// Frontend runs on :3000, so keep backend on a different port by default.
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'syntara-backend', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/giftbox', giftboxRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start
async function start() {
  try {
    await initDB();
    console.log('✅ PostgreSQL connected & tables initialized');
    await connectRedis();
    await cacheInvalidate('product*');
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Syntara Backend running on port ${PORT}`);
    });
  } catch (err) {
    console.error('❌ Startup error:', err.message);
    if (err.message.includes('Redis') || err.message.includes('ECONNREFUSED')) {
      console.log('⚠️  Starting without Redis cache...');
      app.listen(PORT, '0.0.0.0', () => {
        console.log(`🚀 Syntara Backend running on port ${PORT} (no cache)`);
      });
    } else {
      process.exit(1);
    }
  }
}

start();

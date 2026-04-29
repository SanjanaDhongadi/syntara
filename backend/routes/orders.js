const express = require('express');
const { pool } = require('../db');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// POST /api/orders
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { product_id, customization, total_price } = req.body;
    if (!product_id || !total_price) return res.status(400).json({ error: 'product_id and total_price are required' });
    const result = await pool.query(
      "INSERT INTO orders (user_id, product_id, customization, total_price, status) VALUES ($1, $2, $3, $4, 'pending') RETURNING *",
      [req.user.id, product_id, customization || null, total_price]
    );
    res.status(201).json({ message: 'Order placed successfully', order: result.rows[0] });
  } catch (err) { console.error('Create order error:', err); res.status(500).json({ error: 'Failed to place order' }); }
});

// GET /api/orders/:user_id
router.get('/:user_id', authenticateToken, async (req, res) => {
  try {
    const { user_id } = req.params;
    if (parseInt(user_id) !== req.user.id) return res.status(403).json({ error: 'Access denied' });
    const result = await pool.query(
      'SELECT o.*, p.name as product_name, p.category, p.image_url FROM orders o JOIN products p ON o.product_id = p.id WHERE o.user_id = $1 ORDER BY o.created_at DESC',
      [user_id]
    );
    res.json({ orders: result.rows });
  } catch (err) { console.error('Get orders error:', err); res.status(500).json({ error: 'Failed to fetch orders' }); }
});

module.exports = router;

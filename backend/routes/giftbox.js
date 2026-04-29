const express = require('express');
const { pool } = require('../db');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

const BOX_LIMITS = { wooden: 3, cardboard: 4, eco: 5 };

// POST /api/giftbox/validate
router.post('/validate', async (req, res) => {
  try {
    const { box_size, item_ids } = req.body;
    if (!box_size || !item_ids || !Array.isArray(item_ids)) return res.status(400).json({ error: 'box_size and item_ids are required' });
    const maxItems = BOX_LIMITS[box_size];
    if (!maxItems) return res.status(400).json({ error: 'Invalid box_size. Use: wooden, cardboard, or eco' });
    if (item_ids.length === 0) return res.status(400).json({ error: 'At least one item is required' });
    if (item_ids.length > maxItems) return res.status(400).json({ error: `${box_size} box allows maximum ${maxItems} items, got ${item_ids.length}` });
    const result = await pool.query('SELECT id, name, price FROM products WHERE id = ANY($1)', [item_ids]);
    if (result.rows.length !== item_ids.length) return res.status(400).json({ error: 'One or more invalid product IDs' });
    const items = result.rows;
    const total = items.reduce((sum, item) => sum + parseFloat(item.price), 0);
    res.json({ valid: true, box_size, max_items: maxItems, items, total: Math.round(total * 100) / 100 });
  } catch (err) { console.error('Giftbox validate error:', err); res.status(500).json({ error: 'Validation failed' }); }
});

// POST /api/giftbox/order
router.post('/order', authenticateToken, async (req, res) => {
  try {
    const { box_size, item_ids, note, ribbon_color } = req.body;
    if (!box_size || !item_ids || !Array.isArray(item_ids)) return res.status(400).json({ error: 'box_size and item_ids are required' });
    const maxItems = BOX_LIMITS[box_size];
    if (!maxItems) return res.status(400).json({ error: 'Invalid box_size' });
    if (item_ids.length > maxItems) return res.status(400).json({ error: `Maximum ${maxItems} items for ${box_size} box` });
    const result = await pool.query(
      'INSERT INTO gift_box_orders (user_id, box_size, item_ids, note, ribbon_color) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [req.user.id, box_size, item_ids, note || '', ribbon_color || 'terracotta']
    );
    res.status(201).json({ message: 'Gift box order placed successfully', order: result.rows[0] });
  } catch (err) { console.error('Giftbox order error:', err); res.status(500).json({ error: 'Failed to place gift box order' }); }
});

module.exports = router;

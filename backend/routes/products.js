const express = require('express');
const { pool } = require('../db');
const { cacheGet, cacheSet } = require('../redis');
const router = express.Router();

// GET /api/products
router.get('/', async (req, res) => {
  try {
    const { category, occasion, min_price, max_price, customizable, search } = req.query;
    const cacheKey = `products:${JSON.stringify(req.query)}`;
    const cached = await cacheGet(cacheKey);
    if (cached) return res.json(cached);

    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];
    let i = 1;
    if (category) { query += ` AND category = $${i++}`; params.push(category); }
    if (occasion) { query += ` AND occasion = $${i++}`; params.push(occasion); }
    if (min_price) { query += ` AND price >= $${i++}`; params.push(parseFloat(min_price)); }
    if (max_price) { query += ` AND price <= $${i++}`; params.push(parseFloat(max_price)); }
    if (customizable === 'true') query += ' AND is_customizable = true';
    if (search) { query += ` AND (LOWER(name) LIKE $${i} OR LOWER(category) LIKE $${i} OR LOWER(occasion) LIKE $${i})`; params.push(`%${search.toLowerCase()}%`); i++; }
    query += ' ORDER BY id ASC';

    const result = await pool.query(query, params);
    const data = { products: result.rows, total: result.rows.length };
    await cacheSet(cacheKey, data, 300);
    res.json(data);
  } catch (err) { console.error('Products list error:', err); res.status(500).json({ error: 'Failed to fetch products' }); }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const cacheKey = `product:${id}`;
    const cached = await cacheGet(cacheKey);
    if (cached) return res.json(cached);
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Product not found' });
    await cacheSet(cacheKey, result.rows[0], 600);
    res.json(result.rows[0]);
  } catch (err) { console.error('Product detail error:', err); res.status(500).json({ error: 'Failed to fetch product' }); }
});

module.exports = router;

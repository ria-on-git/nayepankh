const router = require('express').Router();
const db = require('../db');
const authMiddleware = require('../middleware/auth');

// Log a donation — called from donate.html on payment success
router.post('/', async (req, res) => {
  const { name, email, amount, type } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO donations (name, email, amount, type) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, email, amount, type || 'one-time']
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all donations — admin only
router.get('/', authMiddleware, async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM donations ORDER BY donated_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
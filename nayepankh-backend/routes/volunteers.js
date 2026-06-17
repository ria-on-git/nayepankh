// routes/volunteers.js
const router = require('express').Router();
const db = require('../db');
const authMiddleware = require('../middleware/auth');

// ─── Submit volunteer application (public) ──────
router.post('/', async (req, res) => {
  const { name, email, phone, city, position, message } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  try {
    // Check if email already exists
    const existing = await db.query('SELECT * FROM volunteers WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'This email has already been registered' });
    }

    const result = await db.query(
      `INSERT INTO volunteers (name, email, phone, city, position, message) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING *`,
      [name, email, phone || null, city || null, position || null, message || null]
    );
    
    res.status(201).json({ 
      success: true, 
      message: 'Volunteer registered successfully',
      data: result.rows[0]
    });
  } catch (err) {
    console.error('Volunteer registration error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ─── Get all volunteers (admin only) ──────────
router.get('/', authMiddleware, async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM volunteers ORDER BY applied_at DESC');
    res.json(result.rows);
  } catch (err) {
    console.error('Volunteers fetch error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Admin login
router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    // Find admin user
    const result = await pool.query(
      'SELECT * FROM admin_users WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const admin = result.rows[0];

    // Verify password
    const isValidPassword = await bcrypt.compare(password, admin.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    // Update last login
    await pool.query(
      'UPDATE admin_users SET last_login = NOW() WHERE id = $1',
      [admin.id]
    );

    // Generate JWT token
    const token = jwt.sign(
      { 
        id: admin.id, 
        email: admin.email, 
        role: 'admin' 
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: admin.id,
        email: admin.email,
        role: 'admin'
      }
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// Verify token
router.get('/verify', verifyToken, (req, res) => {
  res.json({ 
    valid: true, 
    user: req.user 
  });
});

// Au Pair login via invitation token
router.post('/aupair/login', async (req, res) => {
  try {
    const { invitationToken } = req.body;

    if (!invitationToken) {
      return res.status(400).json({ error: 'Invitation token is required.' });
    }

    // Find au pair by invitation token
    const result = await pool.query(
      'SELECT * FROM au_pairs WHERE invitation_token = $1',
      [invitationToken]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Invalid invitation token.' });
    }

    const auPair = result.rows[0];

    // Generate JWT token for au pair
    const token = jwt.sign(
      { 
        id: auPair.id, 
        invitationToken: auPair.invitation_token, 
        role: 'aupair' 
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: auPair.id,
        invitationToken: auPair.invitation_token,
        role: 'aupair',
        isCompleted: auPair.is_completed
      }
    });
  } catch (error) {
    console.error('Au Pair login error:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

module.exports = router;


const express = require('express');
const { v4: uuidv4 } = require('uuid');
const pool = require('../config/database');
const { verifyAdmin, verifyInvitationToken } = require('../middleware/auth');

const router = express.Router();

// Generate invitation link
router.post('/generate', verifyAdmin, async (req, res) => {
  try {
    const { expiresInDays } = req.body;
    
    // Generate unique token
    const token = uuidv4();
    
    // Calculate expiration date
    const expiresAt = expiresInDays 
      ? new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000)
      : null;

    // Create invitation link record
    const result = await pool.query(
      'INSERT INTO invitation_links (token, created_by, expires_at) VALUES ($1, $2, $3) RETURNING *',
      [token, req.user.id, expiresAt]
    );

    const invitationLink = result.rows[0];
    
    // Generate the full URL
    const baseUrl = process.env.CLIENT_URL || 'http://localhost:3000';
    const fullUrl = `${baseUrl}/questionnaire/${token}`;

    res.json({
      token,
      url: fullUrl,
      expiresAt: invitationLink.expires_at,
      createdAt: invitationLink.created_at
    });
  } catch (error) {
    console.error('Error generating invitation link:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// Get invitation link details
router.get('/:token', verifyInvitationToken, async (req, res) => {
  try {
    const { token } = req.params;
    
    const result = await pool.query(
      'SELECT * FROM invitation_links WHERE token = $1',
      [token]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Invitation link not found.' });
    }

    const invitation = result.rows[0];
    
    // Check if au pair already exists for this invitation
    const auPairResult = await pool.query(
      'SELECT id, first_name, last_name, is_completed FROM au_pairs WHERE invitation_token = $1',
      [token]
    );

    res.json({
      token: invitation.token,
      expiresAt: invitation.expires_at,
      isUsed: invitation.is_used,
      usedAt: invitation.used_at,
      auPair: auPairResult.rows[0] || null
    });
  } catch (error) {
    console.error('Error getting invitation details:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// Initialize au pair with invitation token
router.post('/:token/initialize', verifyInvitationToken, async (req, res) => {
  try {
    const { token } = req.params;
    
    // Check if au pair already exists
    const existingResult = await pool.query(
      'SELECT id FROM au_pairs WHERE invitation_token = $1',
      [token]
    );

    if (existingResult.rows.length > 0) {
      return res.json({
        success: true,
        auPairId: existingResult.rows[0].id,
        message: 'Au Pair already exists for this invitation.'
      });
    }

    // Create new au pair record
    const result = await pool.query(
      'INSERT INTO au_pairs (invitation_token) VALUES ($1) RETURNING id',
      [token]
    );

    const auPairId = result.rows[0].id;

    // Mark invitation as used
    await pool.query(
      'UPDATE invitation_links SET is_used = true, used_at = NOW() WHERE token = $1',
      [token]
    );

    res.json({
      success: true,
      auPairId,
      message: 'Au Pair initialized successfully.'
    });
  } catch (error) {
    console.error('Error initializing au pair:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// Get all invitation links (admin only)
router.get('/', verifyAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 50 } = req.query;
    const offset = (page - 1) * limit;

    const result = await pool.query(`
      SELECT 
        il.*,
        ap.first_name,
        ap.last_name,
        ap.is_completed,
        au.email as created_by_email
      FROM invitation_links il
      LEFT JOIN au_pairs ap ON il.token = ap.invitation_token
      LEFT JOIN admin_users au ON il.created_by = au.id
      ORDER BY il.created_at DESC
      LIMIT $1 OFFSET $2
    `, [limit, offset]);

    const countResult = await pool.query('SELECT COUNT(*) FROM invitation_links');
    const total = parseInt(countResult.rows[0].count);

    res.json({
      invitations: result.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error getting invitation links:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// Delete invitation link (admin only)
router.delete('/:token', verifyAdmin, async (req, res) => {
  try {
    const { token } = req.params;

    const result = await pool.query(
      'DELETE FROM invitation_links WHERE token = $1 RETURNING *',
      [token]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Invitation link not found.' });
    }

    res.json({ success: true, message: 'Invitation link deleted successfully.' });
  } catch (error) {
    console.error('Error deleting invitation link:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

module.exports = router;


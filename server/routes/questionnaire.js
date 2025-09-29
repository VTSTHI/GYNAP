const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { verifyToken } = require('../middleware/auth');
const questions = require('../config/questions');

// Get questionnaire structure
router.get('/structure', verifyToken, async (req, res) => {
  try {
    res.json(questions);
  } catch (error) {
    console.error('Error fetching questionnaire structure:', error);
    res.status(500).json({ error: 'Failed to fetch questionnaire structure' });
  }
});

// Save questionnaire responses
router.post('/responses', verifyToken, async (req, res) => {
  try {
    const { responses } = req.body;
    const userId = req.user.id;

    // Save each response as individual row
    const savePromises = Object.entries(responses).map(([fieldId, value]) => {
      return db.query(
        'INSERT INTO questionnaire_responses (au_pair_id, section, field_id, field_value) VALUES ($1, $2, $3, $4) ON CONFLICT (au_pair_id, section, field_id) DO UPDATE SET field_value = $4, updated_at = NOW() RETURNING *',
        [userId, 'personalInfo', fieldId, value]
      );
    });

    await Promise.all(savePromises);

    res.json({ 
      success: true, 
      message: 'Responses saved successfully'
    });
  } catch (error) {
    console.error('Error saving responses:', error);
    res.status(500).json({ error: 'Failed to save responses' });
  }
});

// Get questionnaire responses
router.get('/responses', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    
    const result = await db.query(
      'SELECT field_id, field_value FROM questionnaire_responses WHERE au_pair_id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      return res.json({ responses: null });
    }

    // Convert rows to object
    const responses = {};
    result.rows.forEach(row => {
      responses[row.field_id] = row.field_value;
    });

    res.json({ responses });
  } catch (error) {
    console.error('Error fetching responses:', error);
    res.status(500).json({ error: 'Failed to fetch responses' });
  }
});

module.exports = router;

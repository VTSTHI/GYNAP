const express = require('express');
const pool = require('../config/database');
const { verifyAdmin } = require('../middleware/auth');

const router = express.Router();

// Get all au pairs overview
router.get('/aupairs', verifyAdmin, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        id,
        first_name,
        last_name,
        date_of_birth,
        nationality,
        country_of_residence,
        created_at,
        updated_at,
        is_completed,
        CASE 
          WHEN date_of_birth IS NOT NULL 
          THEN EXTRACT(YEAR FROM AGE(date_of_birth)) 
          ELSE NULL 
        END as age
      FROM au_pairs 
      ORDER BY created_at DESC
    `);

    res.json(result.rows);
  } catch (error) {
    console.error('Error getting au pairs:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// Get specific au pair details
router.get('/aupairs/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    // Get au pair basic info
    const auPairResult = await pool.query(
      'SELECT * FROM au_pairs WHERE id = $1',
      [id]
    );

    if (auPairResult.rows.length === 0) {
      return res.status(404).json({ error: 'Au Pair not found.' });
    }

    // Get questionnaire responses
    const responsesResult = await pool.query(
      'SELECT section, field_id, field_value FROM questionnaire_responses WHERE au_pair_id = $1',
      [id]
    );

    // Transform responses into object structure
    const responses = {};
    responsesResult.rows.forEach(row => {
      if (!responses[row.section]) {
        responses[row.section] = {};
      }
      
      // Try to parse JSON for array fields
      let value = row.field_value;
      try {
        value = JSON.parse(row.field_value);
      } catch (e) {
        // Keep as string if not valid JSON
      }
      
      responses[row.section][row.field_id] = value;
    });

    // Get change log
    const changeLogResult = await pool.query(
      'SELECT * FROM change_logs WHERE au_pair_id = $1 ORDER BY changed_at DESC',
      [id]
    );

    res.json({
      auPair: auPairResult.rows[0],
      responses,
      changeLog: changeLogResult.rows
    });
  } catch (error) {
    console.error('Error getting au pair details:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// Get change logs for all au pairs
router.get('/changelogs', verifyAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 50 } = req.query;
    const offset = (page - 1) * limit;

    const result = await pool.query(`
      SELECT 
        cl.*,
        ap.first_name,
        ap.last_name
      FROM change_logs cl
      JOIN au_pairs ap ON cl.au_pair_id = ap.id
      ORDER BY cl.changed_at DESC
      LIMIT $1 OFFSET $2
    `, [limit, offset]);

    const countResult = await pool.query('SELECT COUNT(*) FROM change_logs');
    const total = parseInt(countResult.rows[0].count);

    res.json({
      logs: result.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error getting change logs:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// Get statistics
router.get('/stats', verifyAdmin, async (req, res) => {
  try {
    const stats = {};

    // Total au pairs
    const totalResult = await pool.query('SELECT COUNT(*) FROM au_pairs');
    stats.totalAuPairs = parseInt(totalResult.rows[0].count);

    // Completed questionnaires
    const completedResult = await pool.query('SELECT COUNT(*) FROM au_pairs WHERE is_completed = true');
    stats.completedQuestionnaires = parseInt(completedResult.rows[0].count);

    // Au pairs by nationality
    const nationalityResult = await pool.query(`
      SELECT nationality, COUNT(*) as count 
      FROM au_pairs 
      WHERE nationality IS NOT NULL 
      GROUP BY nationality 
      ORDER BY count DESC 
      LIMIT 10
    `);
    stats.byNationality = nationalityResult.rows;

    // Au pairs by country of residence
    const residenceResult = await pool.query(`
      SELECT country_of_residence, COUNT(*) as count 
      FROM au_pairs 
      WHERE country_of_residence IS NOT NULL 
      GROUP BY country_of_residence 
      ORDER BY count DESC 
      LIMIT 10
    `);
    stats.byCountryOfResidence = residenceResult.rows;

    // Recent registrations (last 30 days)
    const recentResult = await pool.query(`
      SELECT COUNT(*) 
      FROM au_pairs 
      WHERE created_at >= NOW() - INTERVAL '30 days'
    `);
    stats.recentRegistrations = parseInt(recentResult.rows[0].count);

    res.json(stats);
  } catch (error) {
    console.error('Error getting statistics:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// Delete au pair
router.delete('/aupairs/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM au_pairs WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Au Pair not found.' });
    }

    res.json({ success: true, message: 'Au Pair deleted successfully.' });
  } catch (error) {
    console.error('Error deleting au pair:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

module.exports = router;


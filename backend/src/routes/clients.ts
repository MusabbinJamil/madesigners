import { Router } from 'express';
import pool from '../db/pool.js';
import { verifyAuth } from '../middleware/auth.js';

const router = Router();

router.use(verifyAuth);

// GET /clients — List all clients with campaign stats
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        cl.id,
        cl.name,
        cl.industry,
        cl.contact_email,
        cl.website,
        cl.created_at,
        COUNT(c.id) FILTER (WHERE c.deleted_at IS NULL) AS campaigns,
        COUNT(c.id) FILTER (WHERE c.status = 'active' AND c.deleted_at IS NULL) AS active_campaigns,
        COALESCE(SUM(c.budget) FILTER (WHERE c.deleted_at IS NULL), 0) AS total_budget,
        COALESCE(SUM(c.spend) FILTER (WHERE c.deleted_at IS NULL), 0) AS total_spend
      FROM clients cl
      LEFT JOIN campaigns c ON c.client = cl.name
      WHERE cl.deleted_at IS NULL
      GROUP BY cl.id
      ORDER BY cl.name ASC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error('List clients error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /clients — Create a client
router.post('/', async (req, res) => {
  try {
    const { name, industry, contactEmail, website } = req.body;
    if (!name || !name.trim()) {
      res.status(400).json({ error: 'Client name is required' });
      return;
    }
    const result = await pool.query(
      `INSERT INTO clients (name, industry, contact_email, website)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name.trim(), industry || null, contactEmail || null, website || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err: any) {
    if (err.code === '23505') {
      res.status(409).json({ error: 'Client already exists' });
      return;
    }
    console.error('Create client error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /clients/:id (soft delete)
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'UPDATE clients SET deleted_at = NOW() WHERE id = $1 AND deleted_at IS NULL RETURNING id',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Client not found' });
      return;
    }
    res.status(204).send();
  } catch (err) {
    console.error('Delete client error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

import { Router } from 'express';
import pool from '../db/pool.js';
import { verifyAuth } from '../middleware/auth.js';
import { validateBody, campaignSchema, campaignUpdateSchema } from '../middleware/validate.js';

const router = Router();

// All campaign routes require auth
router.use(verifyAuth);

// GET /campaigns — List with filter, sort, pagination
router.get('/', async (req, res) => {
  try {
    const {
      status,
      client,
      search,
      sort_by = 'created_at',
      sort_dir = 'desc',
      page = '1',
      limit = '20',
    } = req.query;

    const allowedSorts = ['name', 'client', 'status', 'budget', 'spend', 'impressions', 'clicks', 'conversions', 'created_at'];
    const sortCol = allowedSorts.includes(sort_by as string) ? sort_by : 'created_at';
    const sortOrder = sort_dir === 'asc' ? 'ASC' : 'DESC';
    const pageNum = Math.max(1, parseInt(page as string, 10) || 1);
    const pageSize = Math.min(100, Math.max(1, parseInt(limit as string, 10) || 20));
    const offset = (pageNum - 1) * pageSize;

    const conditions: string[] = ['deleted_at IS NULL'];
    const params: (string | number)[] = [];
    let paramIdx = 1;

    if (status) {
      conditions.push(`status = $${paramIdx++}`);
      params.push(status as string);
    }
    if (client) {
      conditions.push(`client = $${paramIdx++}`);
      params.push(client as string);
    }
    if (search) {
      conditions.push(`(name ILIKE $${paramIdx} OR client ILIKE $${paramIdx})`);
      params.push(`%${search}%`);
      paramIdx++;
    }

    const where = conditions.join(' AND ');

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM campaigns WHERE ${where}`,
      params
    );
    const total = parseInt(countResult.rows[0].count, 10);

    const dataResult = await pool.query(
      `SELECT * FROM campaigns WHERE ${where} ORDER BY ${sortCol} ${sortOrder} LIMIT $${paramIdx++} OFFSET $${paramIdx}`,
      [...params, pageSize, offset]
    );

    res.json({
      data: dataResult.rows,
      pagination: {
        page: pageNum,
        limit: pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (err) {
    console.error('List campaigns error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /campaigns/:id
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM campaigns WHERE id = $1 AND deleted_at IS NULL',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Campaign not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Get campaign error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /campaigns
router.post('/', validateBody(campaignSchema), async (req, res) => {
  try {
    const { name, client, status, budget, spend, impressions, clicks, conversions, start_date, end_date } = req.body;
    const result = await pool.query(
      `INSERT INTO campaigns (name, client, status, budget, spend, impressions, clicks, conversions, start_date, end_date, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [name, client, status, budget, spend || 0, impressions || 0, clicks || 0, conversions || 0, start_date, end_date, req.user!.userId]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Create campaign error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /campaigns/:id
router.put('/:id', validateBody(campaignUpdateSchema), async (req, res) => {
  try {
    const fields = Object.keys(req.body);
    if (fields.length === 0) {
      res.status(400).json({ error: 'No fields to update' });
      return;
    }

    const sets = fields.map((f, i) => `${f} = $${i + 1}`);
    sets.push(`updated_at = NOW()`);
    const values = fields.map((f) => req.body[f]);

    const result = await pool.query(
      `UPDATE campaigns SET ${sets.join(', ')} WHERE id = $${fields.length + 1} AND deleted_at IS NULL RETURNING *`,
      [...values, req.params.id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Campaign not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Update campaign error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /campaigns/:id (soft delete)
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'UPDATE campaigns SET deleted_at = NOW() WHERE id = $1 AND deleted_at IS NULL RETURNING id',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Campaign not found' });
      return;
    }
    res.status(204).send();
  } catch (err) {
    console.error('Delete campaign error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

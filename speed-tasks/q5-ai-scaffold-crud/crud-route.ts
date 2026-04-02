import { Router } from 'express';
import { z } from 'zod';
import pg from 'pg';

const router = Router();
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// Validation schema
const clientSchema = z.object({
  name: z.string().min(1).max(255),
  email: z.string().email(),
  industry: z.string().min(1).max(100),
  contact_phone: z.string().optional(),
  website: z.string().url().optional(),
});

// CREATE — POST /clients
router.post('/', async (req, res) => {
  try {
    const data = clientSchema.parse(req.body);
    const result = await pool.query(
      `INSERT INTO clients (name, email, industry, contact_phone, website)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [data.name, data.email, data.industry, data.contact_phone, data.website]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation failed', details: err.flatten().fieldErrors });
      return;
    }
    console.error('Create client error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// READ ALL — GET /clients
router.get('/', async (_req, res) => {
  try {
    const result = await pool.query('SELECT * FROM clients ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    console.error('List clients error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// READ ONE — GET /clients/:id
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM clients WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Client not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Get client error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// UPDATE — PUT /clients/:id
router.put('/:id', async (req, res) => {
  try {
    const data = clientSchema.partial().parse(req.body);
    const fields = Object.keys(data);
    if (fields.length === 0) {
      res.status(400).json({ error: 'No fields to update' });
      return;
    }

    const sets = fields.map((f, i) => `${f} = $${i + 1}`);
    const values = fields.map((f) => data[f as keyof typeof data]);

    const result = await pool.query(
      `UPDATE clients SET ${sets.join(', ')}, updated_at = NOW() WHERE id = $${fields.length + 1} RETURNING *`,
      [...values, req.params.id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Client not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (err) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation failed', details: err.flatten().fieldErrors });
      return;
    }
    console.error('Update client error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE — DELETE /clients/:id
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM clients WHERE id = $1 RETURNING id', [req.params.id]);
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

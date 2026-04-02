// FIXED Express API — All bugs resolved
import express from 'express';
import pg from 'pg';

const app = express();
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// FIX 1: Add body parser middleware
app.use(express.json());

// FIX 2: Use parameterized queries to prevent SQL injection
app.get('/users', async (req, res) => {
  try {
    const { name } = req.query;
    const result = await pool.query('SELECT * FROM users WHERE name = $1', [name]);
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// FIX 3: Wrap async handler in try/catch, return proper status codes
app.get('/campaigns/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM campaigns WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Campaign not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error fetching campaign:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// FIX 4: Proper status code (201) and error handling
app.post('/campaigns', async (req, res) => {
  try {
    const { name, client, budget } = req.body;
    if (!name || !client || !budget) {
      res.status(400).json({ error: 'name, client, and budget are required' });
      return;
    }
    const result = await pool.query(
      'INSERT INTO campaigns (name, client, budget, status) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, client, budget, 'draft']
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error creating campaign:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Global error handler
app.use((err, _req, res, _next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(3000, () => console.log('Server on port 3000'));

// BUGGY Express API — Find and fix the bugs!
import express from 'express';
import pg from 'pg';

const app = express();
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// BUG 1: Missing body parser — req.body is always undefined
// app.use(express.json()); // <-- missing!

// BUG 2: SQL Injection vulnerability
app.get('/users', async (req, res) => {
  const { name } = req.query;
  // VULNERABLE: string concatenation in SQL
  const result = await pool.query(`SELECT * FROM users WHERE name = '${name}'`);
  res.json(result.rows);
});

// BUG 3: Async error not caught — will crash the server
app.get('/campaigns/:id', async (req, res) => {
  const result = await pool.query('SELECT * FROM campaigns WHERE id = $1', [req.params.id]);
  if (result.rows.length === 0) {
    // BUG: throwing after res could send would crash; also no try/catch
    throw new Error('Not found');
  }
  res.json(result.rows[0]);
});

// BUG 4: Race condition + wrong status code
app.post('/campaigns', async (req, res) => {
  const { name, client, budget } = req.body; // will be undefined due to BUG 1
  const result = await pool.query(
    'INSERT INTO campaigns (name, client, budget, status) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, client, budget, 'draft']
  );
  res.status(200).json(result.rows[0]); // BUG: should be 201 for created
});

app.listen(3000, () => console.log('Server on port 3000'));

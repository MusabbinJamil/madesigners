import { Router } from 'express';
import pool from '../db/pool.js';
import { verifyAuth } from '../middleware/auth.js';
import { validateBody, apiKeySchema } from '../middleware/validate.js';
import { encrypt, decrypt } from '../utils/encryption.js';

const router = Router();

router.use(verifyAuth);

// GET /settings — Get user settings (never returns raw key)
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT openai_api_key_encrypted FROM user_settings WHERE user_id = $1',
      [req.user!.userId]
    );
    const row = result.rows[0];
    res.json({
      hasApiKey: !!(row?.openai_api_key_encrypted),
    });
  } catch (err) {
    console.error('Get settings error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /settings/api-key — Save encrypted API key
router.put('/api-key', validateBody(apiKeySchema), async (req, res) => {
  try {
    const { apiKey } = req.body;
    const encrypted = encrypt(apiKey);
    const userId = req.user!.userId;

    await pool.query(
      `INSERT INTO user_settings (user_id, openai_api_key_encrypted, updated_at)
       VALUES ($1, $2, NOW())
       ON CONFLICT (user_id) DO UPDATE SET openai_api_key_encrypted = $2, updated_at = NOW()`,
      [userId, encrypted]
    );

    res.json({ message: 'API key saved' });
  } catch (err) {
    console.error('Save API key error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /settings/api-key — Remove API key
router.delete('/api-key', async (req, res) => {
  try {
    await pool.query(
      'UPDATE user_settings SET openai_api_key_encrypted = NULL, updated_at = NOW() WHERE user_id = $1',
      [req.user!.userId]
    );
    res.status(204).send();
  } catch (err) {
    console.error('Delete API key error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
export { decrypt };

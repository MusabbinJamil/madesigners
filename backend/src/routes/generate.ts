import { Router } from 'express';
import pool from '../db/pool.js';
import { verifyAuth } from '../middleware/auth.js';
import { decrypt } from '../utils/encryption.js';

const router = Router();
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:4000';

router.use(verifyAuth);

// POST /generate/brief — Proxy to AI service or OpenAI directly
router.post('/brief', async (req, res) => {
  try {
    const userId = req.user!.userId;

    // Check if user has an API key
    const result = await pool.query(
      'SELECT openai_api_key_encrypted FROM user_settings WHERE user_id = $1',
      [userId]
    );
    const row = result.rows[0];
    const hasKey = !!(row?.openai_api_key_encrypted);

    if (hasKey) {
      // Decrypt user's API key and call OpenAI directly
      const apiKey = decrypt(row.openai_api_key_encrypted);
      const { formData } = req.body;

      const systemPrompt = `You are a senior creative director at a top advertising agency. Generate a comprehensive creative direction for a campaign based on the brief provided. Include: campaign title suggestion, headline options, tone of voice guide, recommended channels & budget allocation, key visual direction, and competitive positioning. Format with markdown headers and bullet points.`;

      const userPrompt = `Client: ${formData.clientName}
Industry: ${formData.industry}
Website: ${formData.website || 'N/A'}
Competitors: ${formData.competitors || 'N/A'}
Objective: ${formData.objective}
Target Audience: ${formData.targetAudience}
Budget: ${formData.budget}
Timeline: ${formData.timeline}
Tone: ${formData.tone || 'Professional'}
Imagery Style: ${formData.imagery || 'Modern'}
Color Palette: ${formData.colorPalette || 'Brand-aligned'}
Do's: ${formData.dos || 'Maintain brand consistency'}
Don'ts: ${formData.donts || 'Avoid generic messaging'}`;

      const openaiRes = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
          max_tokens: 2000,
        }),
      });

      if (!openaiRes.ok) {
        const err = await openaiRes.json();
        res.status(502).json({ error: err.error?.message || 'OpenAI API error' });
        return;
      }

      const data = await openaiRes.json();
      const content = data.choices?.[0]?.message?.content || 'No response generated.';
      res.json({ content, source: 'openai' });
    } else {
      // Fallback: proxy to mock AI service
      try {
        const aiRes = await fetch(`${AI_SERVICE_URL}/generate/copy`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(req.body),
        });

        if (aiRes.ok) {
          // The mock service uses SSE, so we collect the full response
          const text = await aiRes.text();
          res.json({ content: text, source: 'mock' });
        } else {
          // If mock service is down, return a fallback
          res.json({ content: null, source: 'fallback' });
        }
      } catch {
        // Mock service not available — let frontend use its own fallback
        res.json({ content: null, source: 'fallback' });
      }
    }
  } catch (err) {
    console.error('Generate brief error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

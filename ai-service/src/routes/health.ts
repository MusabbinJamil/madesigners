import { Router } from 'express';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'ai-content-generator',
    timestamp: new Date().toISOString(),
  });
});

export default router;

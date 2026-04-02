import express from 'express';
import cors from 'cors';
import { requestLogger } from './middleware/logger.js';
import healthRoutes from './routes/health.js';
import generateRoutes from './routes/generate.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.use('/health', healthRoutes);
app.use('/generate', generateRoutes);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = parseInt(process.env.PORT || '4000', 10);
app.listen(PORT, () => {
  console.log(`AI Service running on http://localhost:${PORT}`);
});

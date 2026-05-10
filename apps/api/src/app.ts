import express, { type Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import { errorHandler } from './middleware/errorHandler';
import { authRouter } from './routes/auth.routes';
import { assistantRouter } from './routes/assistant.routes';
import { vaultRouter } from './routes/vault.routes';
import { workflowRouter } from './routes/workflow.routes';
import { researchRouter } from './routes/research.routes';
import { adminRouter } from './routes/admin.routes';

export function createApp(): Application {
  const app = express();

  // ── Security & Parsing ───────────────────────────────
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );

  app.use(
    cors({
      origin: process.env.NEXTAUTH_URL ?? 'http://localhost:3000',
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    }),
  );

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

  // ── Health Check ─────────────────────────────────────
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString(), service: 'lexisai-api' });
  });

  // ── Routes ───────────────────────────────────────────
  app.use('/api/auth', authRouter);
  app.use('/api/assistant', assistantRouter);
  app.use('/api/vault', vaultRouter);
  app.use('/api/workflows', workflowRouter);
  app.use('/api/research', researchRouter);
  app.use('/api/admin', adminRouter);

  // ── Error Handler (must be last) ─────────────────────
  app.use(errorHandler);

  return app;
}

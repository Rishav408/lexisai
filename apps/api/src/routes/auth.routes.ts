import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '@lexisai/db';
import { authenticate } from '../middleware/authenticate';
import { tenantResolver } from '../middleware/tenantResolver';
import { requireRole } from '../middleware/authenticate';

export const authRouter = Router();

/**
 * POST /api/auth/refresh — Exchange refresh token for new access token
 * Note: Primary auth is handled by NextAuth on the web app.
 * This endpoint is for API clients (mobile, CLI) that need JWT refresh.
 */
authRouter.post('/refresh', async (_req, res) => {
  res.json({ message: 'Use NextAuth session endpoint for web clients.' });
});

/**
 * GET /api/auth/me — Get current user profile
 */
authRouter.get('/me', authenticate, tenantResolver, async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.firm!.userId },
      include: { firm: true },
      omit: { hashedPassword: true },
    });

    if (!user) { res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'User not found' } }); return; }
    res.json({ success: true, data: user });
  } catch (err) { next(err); }
});

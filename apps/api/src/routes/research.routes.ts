import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '@lexisai/db';
import { authenticate } from '../middleware/authenticate';
import { tenantResolver } from '../middleware/tenantResolver';
import { ragComplete } from '@lexisai/ai';
import { buildResearchPrompt } from '@lexisai/ai';
import { strictRateLimiter } from '../middleware/rateLimiter';

export const researchRouter = Router();
researchRouter.use(authenticate, tenantResolver);

researchRouter.post('/query', strictRateLimiter, async (req, res, next) => {
  try {
    const schema = z.object({
      query: z.string().min(1).max(8000),
      vaultId: z.string().cuid().optional(),
      jurisdiction: z.string().optional(),
      practiceArea: z.string().optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) { res.status(422).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid body' } }); return; }

    const systemPrompt = buildResearchPrompt(parsed.data.jurisdiction, parsed.data.practiceArea);
    const { response, citations } = await ragComplete(
      parsed.data.query,
      req.firm!.id,
      systemPrompt,
      parsed.data.vaultId,
    );

    res.json({ success: true, data: { response, citations } });
  } catch (err) { next(err); }
});

import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '@lexisai/db';
import { authenticate } from '../middleware/authenticate';
import { tenantResolver } from '../middleware/tenantResolver';

export const workflowRouter = Router();
workflowRouter.use(authenticate, tenantResolver);

workflowRouter.get('/', async (req, res, next) => {
  try {
    const workflows = await prisma.workflow.findMany({
      where: { firmId: req.firm!.id },
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { runs: true } } },
    });
    res.json({ success: true, data: workflows });
  } catch (err) { next(err); }
});

workflowRouter.post('/', async (req, res, next) => {
  try {
    const schema = z.object({
      name: z.string().min(1).max(100),
      description: z.string().optional(),
      steps: z.array(z.unknown()).default([]),
      isPublic: z.boolean().optional().default(false),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) { res.status(422).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid body' } }); return; }

    const workflow = await prisma.workflow.create({
      data: { firmId: req.firm!.id, ...parsed.data },
    });
    res.status(201).json({ success: true, data: workflow });
  } catch (err) { next(err); }
});

workflowRouter.get('/:workflowId', async (req, res, next) => {
  try {
    const workflow = await prisma.workflow.findFirst({
      where: { id: req.params['workflowId'], firmId: req.firm!.id },
      include: { runs: { orderBy: { startedAt: 'desc' }, take: 10 } },
    });
    if (!workflow) { res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Workflow not found' } }); return; }
    res.json({ success: true, data: workflow });
  } catch (err) { next(err); }
});

workflowRouter.post('/:workflowId/run', async (req, res, next) => {
  try {
    const schema = z.object({ inputs: z.record(z.unknown()).default({}) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) { res.status(422).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid body' } }); return; }

    const workflow = await prisma.workflow.findFirst({ where: { id: req.params['workflowId'], firmId: req.firm!.id } });
    if (!workflow) { res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Workflow not found' } }); return; }

    const run = await prisma.workflowRun.create({
      data: {
        workflowId: workflow.id,
        userId: req.firm!.userId,
        status: 'QUEUED',
        inputs: parsed.data.inputs,
      },
    });
    res.status(201).json({ success: true, data: run });
  } catch (err) { next(err); }
});

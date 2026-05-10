import { Router } from 'express';
import { prisma } from '@lexisai/db';
import { authenticate, requireRole } from '../middleware/authenticate';
import { tenantResolver } from '../middleware/tenantResolver';

export const adminRouter = Router();
adminRouter.use(authenticate, tenantResolver, requireRole('ADMIN'));

adminRouter.get('/users', async (req, res, next) => {
  try {
    const users = await prisma.user.findMany({
      where: { firmId: req.firm!.id },
      orderBy: { createdAt: 'desc' },
      omit: { hashedPassword: true },
    });
    res.json({ success: true, data: users });
  } catch (err) { next(err); }
});

adminRouter.get('/audit-logs', async (req, res, next) => {
  try {
    const page = Number(req.query['page'] ?? 1);
    const pageSize = Number(req.query['pageSize'] ?? 20);

    const [logs, total] = await Promise.all([
      prisma.auditLog.findMany({
        where: { firmId: req.firm!.id },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
        include: { user: { select: { name: true, email: true } } },
      }),
      prisma.auditLog.count({ where: { firmId: req.firm!.id } }),
    ]);

    res.json({ success: true, data: logs, meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) } });
  } catch (err) { next(err); }
});

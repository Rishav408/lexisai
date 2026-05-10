import type { Request, Response, NextFunction } from 'express';
import type { JwtPayload } from '@lexisai/types';

declare global {
  namespace Express {
    interface Request {
      firm?: {
        id: string;
        userId: string;
        role: JwtPayload['role'];
      };
    }
  }
}

/**
 * Extracts tenant context from the authenticated JWT payload.
 * Must run AFTER the authenticate middleware.
 */
export function tenantResolver(req: Request, res: Response, next: NextFunction): void {
  if (!req.user) {
    res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  req.firm = {
    id: req.user.firmId,
    userId: req.user.sub,
    role: req.user.role,
  };

  req.firmId = req.user.firmId;

  next();
}

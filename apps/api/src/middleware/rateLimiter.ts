import type { Request, Response, NextFunction } from 'express';
import { RateLimiterRedis } from 'rate-limiter-flexible';
import { redis } from '../lib/redis';

const rateLimiter = new RateLimiterRedis({
  storeClient: redis,
  keyPrefix: 'rl',
  points: 60,
  duration: 60,
  blockDuration: 60,
});

const strictLimiter = new RateLimiterRedis({
  storeClient: redis,
  keyPrefix: 'rl_strict',
  points: 10,
  duration: 60,
  blockDuration: 120,
});

export async function rateLimiter_mw(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const key = req.user?.sub ?? req.ip ?? 'anon';
  try {
    await rateLimiter.consume(key);
    next();
  } catch {
    res.status(429).json({
      success: false,
      error: { code: 'RATE_LIMITED', message: 'Too many requests. Please slow down.' },
    });
  }
}

export async function strictRateLimiter(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const key = req.user?.sub ?? req.ip ?? 'anon';
  try {
    await strictLimiter.consume(key);
    next();
  } catch {
    res.status(429).json({
      success: false,
      error: { code: 'AI_RATE_LIMITED', message: 'AI request limit reached. Please wait.' },
    });
  }
}

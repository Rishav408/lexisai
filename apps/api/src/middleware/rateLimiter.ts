import type { Request, Response, NextFunction } from 'express';
import { RateLimiterRedis } from 'rate-limiter-flexible';
import { bullRedis } from '../lib/redis';

const rateLimiter = new RateLimiterRedis({
  storeClient: bullRedis,
  keyPrefix: 'rl',
  points: 60,      // requests
  duration: 60,    // per 60 seconds
  blockDuration: 60,
});

const strictLimiter = new RateLimiterRedis({
  storeClient: bullRedis,
  keyPrefix: 'rl_strict',
  points: 10,     // 10 AI requests
  duration: 60,   // per minute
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
      error: { code: 'AI_RATE_LIMITED', message: 'AI request limit reached. Please wait a moment.' },
    });
  }
}

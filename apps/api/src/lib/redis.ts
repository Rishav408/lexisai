import { createClient } from 'redis';
import type { RedisClientType } from 'redis';
import IORedis from 'ioredis';

// IORedis client for BullMQ (requires IORedis)
export const bullRedis = new IORedis(process.env.REDIS_URL ?? 'redis://localhost:6379', {
  maxRetriesPerRequest: null, // required for BullMQ
  enableReadyCheck: false,
});

// Standard node-redis client for rate limiting / caching
let redisClient: ReturnType<typeof createClient> | null = null;

export async function getRedisClient(): Promise<ReturnType<typeof createClient>> {
  if (redisClient) return redisClient;

  redisClient = createClient({ url: process.env.REDIS_URL ?? 'redis://localhost:6379' });
  redisClient.on('error', (err) => console.error('Redis error:', err));
  await redisClient.connect();

  return redisClient;
}

export { IORedis };

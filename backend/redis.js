const { createClient } = require('redis');

let redisClient = null;
let isRedisConnected = false;
let isConnecting = false;

async function connectRedis() {
  if (isRedisConnected || isConnecting) return;

  isConnecting = true;

  try {
    const url =
      process.env.REDIS_URL ||
      `redis://${process.env.REDIS_HOST || 'localhost'}:${process.env.REDIS_PORT || 6379}`;

    redisClient = createClient({
      url,
      socket: {
        reconnectStrategy: () => {
          console.warn('⚠️ Redis disabled (no retries)');
          return new Error('Stop reconnect');
        },
      },
    });

    redisClient.on('error', () => {});

    await redisClient.connect();

    if (redisClient.isOpen) {
      isRedisConnected = true;
      console.log('✅ Redis connected');
    } else {
      console.warn('⚠️ Redis not running, skipping...');
    }
  } catch (err) {
    redisClient = null;
    console.warn('⚠️ Redis not running, skipping...');
  } finally {
    isConnecting = false;
  }
}

function getRedisClient() {
  return isRedisConnected ? redisClient : null;
}

async function cacheGet(key) {
  if (!isRedisConnected) return null;
  try {
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

async function cacheSet(key, value, ttl = 300) {
  if (!isRedisConnected) return;
  try {
    await redisClient.setEx(key, ttl, JSON.stringify(value));
  } catch {}
}

async function cacheInvalidate(pattern) {
  if (!isRedisConnected) return;
  try {
    const keys = await redisClient.keys(pattern);
    if (keys.length > 0) await redisClient.del(keys);
  } catch {}
}

module.exports = {
  connectRedis,
  getRedisClient,
  cacheGet,
  cacheSet,
  cacheInvalidate,
};
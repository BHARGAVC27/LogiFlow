import { createClient } from 'redis';

const REDIS_URL = process.env.REDIS_URL;

let redis;

if (!REDIS_URL) {
    console.warn('Redis environment variables are missing!');
}

if (process.env.NODE_ENV === 'production') {
    redis = createClient({ url: REDIS_URL });
    redis.on('error', (err) => console.error('Redis Client Error', err));
    await redis.connect();
} else {
    if (!global.redisClient) {
        global.redisClient = createClient({ url: REDIS_URL });
        global.redisClient.on('error', (err) => console.error('Redis Client Error', err));
        await global.redisClient.connect();
    }
    redis = global.redisClient;
}

export default redis;

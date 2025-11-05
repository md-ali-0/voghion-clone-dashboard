import config from "@/config";
import Redis from "ioredis";

let redis: Redis;

// Check if we're in development and Redis is not configured
const redisUrl = config.redis_url || "redis://localhost:6379";
console.log("Redis URL from config:", redisUrl);

try {
  console.log("Attempting to connect to Redis at:", redisUrl);
  redis = new Redis(redisUrl, {
    retryStrategy: (times) => {
      console.warn(`Redis connection attempt ${times} failed`);
      // Retry after 2 seconds, up to 5 times
      if (times < 5) {
        return 2000;
      }
      console.error("Redis connection failed after 5 attempts");
      return null;
    },
    connectTimeout: 5000, // 5 seconds
    lazyConnect: true, // Don't connect immediately
  });

  // Test connection
  redis.connect().catch((error) => {
    console.error("Redis initial connection failed:", error);
  });

  redis.on("connect", () => {
    console.log("Redis connected successfully");
  });

  redis.on("error", (error) => {
    console.error("Redis connection error:", error.message);
  });

  redis.on("close", () => {
    console.log("Redis connection closed");
  });

  redis.on("reconnecting", () => {
    console.log("Redis reconnecting...");
  });
} catch (error) {
  console.error("Redis initialization failed:", error);
  console.warn("Redis connection failed, using mock implementation");
  // Mock Redis implementation for development
  redis = {
    get: async (key: string) => {
      console.log(`Mock Redis GET: ${key}`);
      return null;
    },
    set: async (key: string, value: string) => {
      console.log(`Mock Redis SET: ${key} = ${value}`);
      return "OK";
    },
    del: async (key: string) => {
      console.log(`Mock Redis DEL: ${key}`);
      return 1;
    },
    flushdb: async () => {
      console.log("Mock Redis FLUSHDB");
      return "OK";
    },
    connect: async () => {
      console.log("Mock Redis connect");
      return Promise.resolve();
    },
    ping: async () => {
      console.log("Mock Redis ping");
      return Promise.resolve("PONG");
    },
  } as unknown as Redis;
}

export default redis;

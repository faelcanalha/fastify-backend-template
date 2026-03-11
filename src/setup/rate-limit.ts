import rateLimit from "@fastify/rate-limit";
import fp from "fastify-plugin";

export default fp(async (app) => {
  await app.register(rateLimit, {
    global: true,
    max: 100,
    timeWindow: "1 minute",
    addHeaders: {
      "x-ratelimit-limit": true,
      "x-ratelimit-remaining": true,
      "x-ratelimit-reset": true,
      "retry-after": true,
    },
    keyGenerator: (req) => {
      const xf = (req.headers["x-forwarded-for"] as string) || "";
      const ip = xf.split(",")[0]?.trim() || req.ip;
      return ip;
    },
    errorResponseBuilder: (_req, context) => {
      return {
        statusCode: 429,
        error: "Too Many Requests",
        message: "Too Many Requests",
        code: "RATE_LIMIT_EXCEEDED",
        ttl: context.ttl,
      };
    },
  });
});

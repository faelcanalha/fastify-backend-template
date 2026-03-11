import type { FastifyInstance } from "fastify";

export default async function hooks(app: FastifyInstance) {
  app.addHook("onRequest", async (req, _reply) => {
    req.headers["x-request-start"] = Date.now().toString();
  });

  app.addHook("onSend", async (req, reply, payload) => {
    const start = Number(req.headers["x-request-start"] ?? Date.now());
    const ms = Date.now() - start;
    reply.header("x-response-time", `${ms}ms`);

    let body: unknown = null;
    try {
      if (typeof payload === "string") body = JSON.parse(payload);
    } catch {}

    req.log.info(
      `${req.method} ${req.url} → ${reply.statusCode} (${ms}ms) %j`,
      body,
    );

    return payload;
  });
}

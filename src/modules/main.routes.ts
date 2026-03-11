import type { FastifyInstance } from "fastify";

export default async function routes(app: FastifyInstance) {
  app.get("/", async () => {
    return { message: "Hello World!" };
  });

  app.get("/health", async () => {
    return { message: "OK" };
  });
}

import cookie from "@fastify/cookie";
import cors from "@fastify/cors";
import type { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import ajvErrors from "ajv-errors";
import ajvFormats from "ajv-formats";
import Fastify from "fastify";
import fp from "fastify-plugin";
import autoRoutes from "@/setup/auto-routes";
import routes from "@/setup/hooks";
import hooks from "@/setup/hooks";
import rateLimit from "@/setup/rate-limit";
import errorHandler from "./error-handler";

export async function buildApp() {
  const logger = {
    level: "debug",
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
        translateTime: "HH:MM:ss.l",
        ignore: "pid,hostname",
        singleLine: false,
      },
    },
  };

  const app = Fastify({
    logger,
    genReqId: () => Math.random().toString(36).slice(2, 10),
    disableRequestLogging: true,
    ajv: {
      customOptions: { allErrors: true },
      plugins: [ajvFormats, ajvErrors],
    },
  }).withTypeProvider<TypeBoxTypeProvider>();

  app.setErrorHandler(errorHandler);

  await app.register(cors);
  await app.register(cookie);
  await app.register(rateLimit);
  await app.register(fp(hooks));
  await app.register(autoRoutes);
  await app.register(routes);

  return app;
}

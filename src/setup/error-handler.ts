import type { FastifyInstance } from "fastify";
import { HttpError } from "./http-error";

const errorHandler: FastifyInstance["errorHandler"] = (
  error,
  _request,
  reply,
) => {
  if (error instanceof HttpError) {
    return reply.status(error.statusCode).send({
      statusCode: error.statusCode,
      error: error.name,
      message: error.message,
    });
  }

  if ("validation" in (error as object)) {
    return reply.status(400).send({
      statusCode: 400,
      error: "Bad Request",
      message: (error as Error).message,
    });
  }

  if (
    "statusCode" in (error as object) &&
    (error as { statusCode: number }).statusCode === 429
  ) {
    return reply.status(429).send({
      statusCode: 429,
      error: "Too Many Requests",
      message: "Too many requests, please try again later.",
    });
  }

  console.log(error);

  return reply.status(500).send({
    error: "Internal Server Error",
    message: "An unexpected error occurred",
  });
};

export default errorHandler;

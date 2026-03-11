import type { Static } from "@sinclair/typebox";
import type { FastifyInstance } from "fastify";
import {
  CreateUserSchema,
  GetUniqueUserSchema,
  GetUserWithFilterSchema,
} from "./user.schema";
import { userService } from "./user.service";

export default async function userRoutes(app: FastifyInstance) {
  app.get("/api/users", async (_request, reply) => {
    const users = await userService.findUsers();
    return reply.status(200).send({ message: "Users fetched.", users });
  });

  app.get<{ Params: Static<typeof GetUniqueUserSchema> }>(
    "/api/users/:userId",
    { schema: { params: GetUniqueUserSchema } },
    async (request, reply) => {
      const { userId } = request.params;

      const user = await userService.findUserById(userId);
      return reply.status(200).send({ message: "User fetched.", user });
    },
  );

  app.post<{ Body: Static<typeof CreateUserSchema> }>(
    "/api/users",
    {
      schema: { body: CreateUserSchema },
      config: { rateLimit: { max: 20, timeWindow: "5 minutes" } },
    },
    async (request, reply) => {
      const userCreated = await userService.createUser(request.body);

      return reply
        .status(201)
        .send({ message: "User created.", user: userCreated });
    },
  );

  app.get<{ Querystring: Static<typeof GetUserWithFilterSchema> }>(
    "/api/users/filter",
    { schema: { querystring: GetUserWithFilterSchema } },
    async (request, reply) => {
      const usersFiltered = await userService.findUserByFilters(request.body);
      return reply
        .status(200)
        .send({ message: "Users filtered.", users: usersFiltered });
    },
  );
}

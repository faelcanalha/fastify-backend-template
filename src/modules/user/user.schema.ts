import { type Static, Type } from "@sinclair/typebox";

export const CreateUserSchema = Type.Object({
  username: Type.String({
    minLength: 3,
    maxLength: 20,
    errorMessage: "Username must be between 3 and 20 characters",
  }),
  password: Type.String({
    minLength: 8,
    maxLength: 100,
    errorMessage: "Password must be at least 8 characters",
  }),
  email: Type.String({
    format: "email",
    errorMessage: "Invalid email address",
  }),
});

export const GetUniqueUserSchema = Type.Object({
  userId: Type.String(),
});

export const GetUserWithFilterSchema = Type.Object({
  isBanned: Type.Optional(Type.Boolean()),
  isAdmin: Type.Optional(Type.Boolean()),
  haveSubscription: Type.Optional(Type.Boolean()),
});

export type CreateUserSchema = Static<typeof CreateUserSchema>;
export type GetUniqueUserSchema = Static<typeof GetUniqueUserSchema>;
export type GetUserWithFilterSchema = Static<typeof GetUserWithFilterSchema>;

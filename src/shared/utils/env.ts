import { Type } from "@sinclair/typebox";
import { Value } from "@sinclair/typebox/value";
import "dotenv/config";

const envSchema = Type.Object({
  API_PORT: Type.Number(),
});

export const env = Value.Parse(
  envSchema,
  Value.Convert(envSchema, process.env),
);

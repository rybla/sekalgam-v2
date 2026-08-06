import Type from "typebox";
import Schema from "typebox/schema";
import Value from "typebox/value";

export const EnvSchema = Type.Object({
  DATABASE_URL: Type.String({ default: "./database/main-v0.db" }),
  MIGRATIONS_DIRPATH: Type.String({ default: "./drizzle" }),
  PROTOCOL: Type.String({ default: "http" }),
  HOSTNAME: Type.String({ default: "localhost" }),
  PORT: Type.String({ default: "3000" }),
});

export const EnvParser = Schema.Compile(EnvSchema);

export const EnvValue = Value.Create(EnvSchema);

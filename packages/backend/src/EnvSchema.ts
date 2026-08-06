import Type from "typebox";
import Schema from "typebox/schema";
import Value from "typebox/value";

export const EnvSchema = Type.Object({
  DATABASE_URL: Type.String({ default: "./database/main-v0.db" }),
  MIGRATION_DIRPATH: Type.String(),
  PROTOCOL: Type.String(),
  HOSTNAME: Type.String(),
  PORT: Type.String(),
});

export const EnvParser = Schema.Compile(EnvSchema);

export const EnvValue = Value.Create(EnvSchema);

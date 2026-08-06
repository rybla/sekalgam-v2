import { env } from "@/env";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: env.MIGRATION_DIRPATH,
  schema: "./src/db/schema.ts",
  dialect: "sqlite",
  dbCredentials: {
    url: env.DATABASE_URL,
  },
});

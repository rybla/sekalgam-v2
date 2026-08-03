import { defineConfig } from "drizzle-kit";
import { migrationsFolder } from "./src/constants";

export default defineConfig({
  out: migrationsFolder,
  schema: "./src/db/schema.ts",
  dialect: "sqlite",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});

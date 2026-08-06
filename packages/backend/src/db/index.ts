import { migrationDirpath } from "@/constants";
import * as schema from "@/db/schema";
import { env } from "@/env";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as migrator from "drizzle-orm/better-sqlite3/migrator";

const db = drizzle({ client: new Database(env.DATABASE_URL), schema });
export default db;

/**
 * Run database migrations.
 */
export function migrate() {
  console.log("Running migrations...");

  migrator.migrate(db, { migrationsFolder: migrationDirpath });

  console.log("Migrations applied successfully!");
}

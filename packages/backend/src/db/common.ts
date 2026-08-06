import Database from "better-sqlite3";
import type { Output } from "common";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as migrator from "drizzle-orm/better-sqlite3/migrator";
import * as schema from "./schema";

export type Db = Output<typeof connect>;

export const connect = (url: string) =>
  drizzle({ client: new Database(url), schema });

export const migrate = (db: Db, migrationsDirpath: string) =>
  migrator.migrate(db, { migrationsFolder: migrationsDirpath });

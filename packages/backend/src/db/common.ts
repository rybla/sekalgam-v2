import Database from "better-sqlite3";
import type { Output } from "common";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as migrator from "drizzle-orm/better-sqlite3/migrator";
import fs from "fs";
import path from "path";
import * as schema from "./schema";

export type Db = Output<typeof connect>;

export const connect = (url: string) => {
  const filepath = url.replace(/^file:/, "");
  if (path.dirname(filepath) && !fs.existsSync(path.dirname(filepath))) {
    fs.mkdirSync(path.dirname(filepath), { recursive: true });
  }
  return drizzle({ client: new Database(filepath), schema });
};

export const migrate = (db: Db, migrationsDirpath: string) =>
  migrator.migrate(db, { migrationsFolder: migrationsDirpath });

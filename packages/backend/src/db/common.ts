import Database from "better-sqlite3";
import type { Output } from "common";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as migrator from "drizzle-orm/better-sqlite3/migrator";
import fs from "fs";
import path from "path";
import * as schema from "@/db/schema";

export type Db = Output<typeof connect>;

export const connect = (url: string) => {
  console.log(`Connecting to database at URL "${url}" ...`);

  const filepath = url.replace(/^file:/, "");
  if (path.dirname(filepath) && !fs.existsSync(path.dirname(filepath))) {
    console.log(
      `The parent directory of the database path is missing, so, initializing it now.`
    );
    fs.mkdirSync(path.dirname(filepath), { recursive: true });
  }

  const client = new Database(filepath);
  console.log(`Successfully connected to database client!`);

  return drizzle({ client: client, schema });
};

export const migrate = (db: Db, migrationsDirpath: string) => {
  console.log(`Migrating database ...`);
  migrator.migrate(db, { migrationsFolder: migrationsDirpath });
  console.log(`Successfully migrated database!`);
};

import { migrate } from "@/db";
import { env } from "@/env";
import fs from "fs";

try {
  const backupFilepath = `${env.DATABASE_URL}.backup`;
  console.log(`Copying current database to backup at: "${backupFilepath}"`);
  fs.copyFileSync(env.DATABASE_URL, backupFilepath);

  migrate();

  process.exit(0);
} catch (err) {
  console.error("Migration failed:");
  console.error(err);

  process.exit(1);
}

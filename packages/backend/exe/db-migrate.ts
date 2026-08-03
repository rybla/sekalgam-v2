import { env } from "@/env";
import fs from "fs";
import path from "path";

try {
  if (!fs.existsSync(path.dirname(env.DATABASE_URL))) {
    console.log(`Creating parent directory for database files.`);
    fs.mkdirSync(path.dirname(env.DATABASE_URL), { recursive: true });
  }

  const backupFilepath = `${env.DATABASE_URL}.backup`;
  if (fs.existsSync(backupFilepath)) {
    console.log(`Copying current database to backup at: "${backupFilepath}".`);
    fs.copyFileSync(env.DATABASE_URL, backupFilepath);
  }

  const { migrate } = await import("@/db");
  migrate();

  process.exit(0);
} catch (err) {
  console.error("Migration failed:");
  console.error(err);

  process.exit(1);
}

import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const evaluationsTable = sqliteTable("evaluations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  input: text("input").notNull(),
  output: text("output").notNull(),
});

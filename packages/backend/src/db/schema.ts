import type { Term } from "common";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const evaluationsTable = sqliteTable("evaluations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  input: text("input", { mode: "json" }).$type<Term>().notNull(),
  output: text("output", { mode: "json" }).$type<Term>().notNull(),
});

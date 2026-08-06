import type { Term } from "common";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const evaluationsTable = sqliteTable("evaluations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  term: text("term", { mode: "json" }).$type<Term>().notNull(),
  value: text("value", { mode: "json" }).$type<Term>().notNull(),
});

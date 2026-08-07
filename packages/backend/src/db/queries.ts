import { evaluationsTable } from "@/db/schema";
import type { Term } from "common";
import { eq } from "drizzle-orm";
import type { Db } from "@/db/common";

/**
 * Gets the output for the given input term.
 * @param db The database connection.
 * @param term The input term.
 * @returns The cached output term, or undefined if not found.
 */
export function getValue(db: Db, term: Term): Term | undefined {
  const result = db
    .select({ value: evaluationsTable.value })
    .from(evaluationsTable)
    .where(eq(evaluationsTable.term, term))
    .get();

  return result?.value;
}

/**
 * Gets the output for the given input term.
 * @param db The database connection.
 * @param term The input term.
 * @param value The evaluated output term.
 * @returns The number of changes incurred by this query.
 */
export function setEvaluation(db: Db, term: Term, value: Term) {
  const result = db
    .insert(evaluationsTable)
    .values({ term, value })
    .returning()
    .run();
  return result.changes;
}

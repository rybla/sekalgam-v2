import { evaluationsTable } from "@/db/schema";
import type { Term } from "common";
import { eq } from "drizzle-orm";
import type { Db } from "./common";

/**
 * Gets the output for the given input term.
 * @param db The database connection.
 * @param input The input term.
 * @returns The cached output term, or undefined if not found.
 */
export function getOutput(db: Db, input: Term): Term | undefined {
  const result = db
    .select({ output: evaluationsTable.output })
    .from(evaluationsTable)
    .where(eq(evaluationsTable.input, input))
    .get();

  return result?.output;
}

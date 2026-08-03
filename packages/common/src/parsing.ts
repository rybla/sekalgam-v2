import type { Term } from "@/ontology";

type Position = {
  line: number;
  column: number;
};

export class Parser {
  inputName: string;
  inputLines: string[];
  position: Position;

  constructor(inputName: string, input: string) {
    this.inputName = inputName;
    this.inputLines = input.split("\n");
    this.position = { line: 0, column: 0 };
  }

  parseTerm(): Term {
    throw new Error("TODO: parse a term");
  }
}

export class ParsingError extends Error {
  constructor(inputName: string, position: Position, message: string) {
    super(
      `${inputName}:${position.line}:${position.column} Parsing error:\n${message}`
    );
  }
}

/**
 * Parses a term from input string.
 * @param inputName The name of the input source.
 * @param input The input source content.
 * @returns The parsed term.
 */
export function parseTerm(inputName: string, input: string): Term {
  return new Parser(inputName, input).parseTerm();
}

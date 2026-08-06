import { mk, type Term } from "@/ontology";
import Type from "typebox";

export type Position = Type.Static<typeof Position>;
export const Position = Type.Object({
  line: Type.Number(),
  column: Type.Number(),
});

type Token = {
  type: "LPAREN" | "RPAREN" | "ARROW" | "IDENT" | "EOF";
  value: string;
  start: Position;
  end: Position;
};

export class Parser {
  inputName: string;
  inputLines: string[];
  position: Position;
  private tokenBuffer: Token[] = [];

  constructor(inputName: string, input: string) {
    this.inputName = inputName;
    this.inputLines = input.split("\n");
    this.position = { line: 0, column: 0 };
  }

  peekChar(): { char: string; pos: Position } | null {
    const { line, column } = this.position;
    if (line >= this.inputLines.length) {
      return null;
    }
    const currentLine = this.inputLines[line];
    if (currentLine && column < currentLine.length) {
      const char = currentLine[column];
      if (char !== undefined) {
        return { char, pos: { line, column } };
      }
    }
    if (line < this.inputLines.length - 1) {
      return { char: "\n", pos: { line, column } };
    }
    return null;
  }

  nextChar(): string | null {
    const next = this.peekChar();
    if (!next) {
      return null;
    }
    if (next.char === "\n") {
      this.position.line++;
      this.position.column = 0;
    } else {
      this.position.column++;
    }
    return next.char;
  }

  skipWhitespace() {
    while (true) {
      const next = this.peekChar();
      if (!next) {
        break;
      }
      if ([" ", "\t", "\r", "\n"].includes(next.char)) {
        this.nextChar();
      } else {
        break;
      }
    }
  }

  nextToken(): Token {
    this.skipWhitespace();
    const start = { ...this.position };
    const next = this.peekChar();
    if (!next) {
      return { type: "EOF", value: "", start, end: { ...this.position } };
    }

    if (next.char === "(") {
      this.nextChar();
      return { type: "LPAREN", value: "(", start, end: { ...this.position } };
    }

    if (next.char === ")") {
      this.nextChar();
      return { type: "RPAREN", value: ")", start, end: { ...this.position } };
    }

    // Is it maybe "=>"?
    if (next.char === "=") {
      // Check if next char is ">"
      const line = next.pos.line;
      const nextCol = next.pos.column + 1;
      const currentLine = this.inputLines[line];
      if (
        currentLine &&
        nextCol < currentLine.length &&
        currentLine[nextCol] === ">"
      ) {
        this.nextChar(); // consume "="
        this.nextChar(); // consume ">"
        return { type: "ARROW", value: "=>", start, end: { ...this.position } };
      }
    }

    let value = "";
    while (true) {
      const current = this.peekChar();
      if (!current) {
        break;
      }
      if ([" ", "\t", "\r", "\n", "(", ")"].includes(current.char)) {
        break;
      }
      if (current.char === "=") {
        // Look ahead to check for "=>"
        const line = current.pos.line;
        const nextCol = current.pos.column + 1;
        const currentLine = this.inputLines[line];
        if (
          currentLine &&
          nextCol < currentLine.length &&
          currentLine[nextCol] === ">"
        ) {
          break;
        }
      }
      value += this.nextChar();
    }

    if (value.length > 0) {
      return { type: "IDENT", value, start, end: { ...this.position } };
    }

    const badChar = this.nextChar() || "";
    throw new ParsingError(
      this.inputName,
      start,
      `Unexpected character: '${badChar}'`
    );
  }

  peekTokenAt(offset: number): Token {
    while (this.tokenBuffer.length <= offset) {
      this.tokenBuffer.push(this.nextToken());
    }
    const tok = this.tokenBuffer[offset];
    if (!tok) {
      throw new Error(`Token buffer error: expected token at offset ${offset}`);
    }
    return tok;
  }

  consumeToken(): Token {
    if (this.tokenBuffer.length > 0) {
      return this.tokenBuffer.shift()!;
    }
    return this.nextToken();
  }

  isLambda(): boolean {
    let i = 0;
    while (true) {
      const tok = this.peekTokenAt(i);
      if (tok.type === "IDENT") {
        i++;
      } else if (tok.type === "ARROW") {
        return i > 0;
      } else {
        return false;
      }
    }
  }

  parseTerm(): Term {
    if (this.isLambda()) {
      return this.parseLambda();
    } else {
      return this.parseApp();
    }
  }

  parseLambda(): Term {
    const params: string[] = [];
    while (this.peekTokenAt(0).type === "IDENT") {
      const tok = this.consumeToken();
      params.push(tok.value);
    }
    const arrow = this.consumeToken();
    if (arrow.type !== "ARROW") {
      throw new ParsingError(
        this.inputName,
        arrow.start,
        `Expected '=>', found '${arrow.value}'`
      );
    }
    const body = this.parseTerm();
    return mk.lams(params, body);
  }

  parseApp(): Term {
    let fun = this.parseAtom();
    while (this.isAtomTermStart(this.peekTokenAt(0))) {
      const arg = this.parseAtom();
      fun = mk.app(fun, arg);
    }
    return fun;
  }

  isAtomTermStart(tok: Token): boolean {
    return tok.type === "IDENT" || tok.type === "LPAREN";
  }

  parseAtom(): Term {
    const tok = this.consumeToken();
    if (tok.type === "IDENT") {
      return mk.var(tok.value);
    }
    if (tok.type === "LPAREN") {
      const term = this.parseTerm();
      const rparen = this.consumeToken();
      if (rparen.type !== "RPAREN") {
        throw new ParsingError(
          this.inputName,
          rparen.start,
          `Expected ')', found '${rparen.value}'`
        );
      }
      return term;
    }
    throw new ParsingError(
      this.inputName,
      tok.start,
      `Expected variable or '(', found '${tok.value}'`
    );
  }
}

export type ParsingErrorInfo = Type.Static<typeof ParsingErrorInfo>;
export const ParsingErrorInfo = Type.Object({
  inputName: Type.String(),
  position: Position,
  message: Type.String(),
});

export class ParsingError extends Error {
  info: ParsingErrorInfo;

  constructor(inputName: string, position: Position, message: string) {
    super(
      `${inputName}:${position.line}:${position.column} Parsing error:\n${message}`
    );
    this.info = { inputName, position, message };
  }
}

/**
 * Parses a term from input string.
 * @param inputName The name of the input source.
 * @param input The input source content.
 * @returns The parsed term.
 */
export function parseTerm(inputName: string, input: string): Term {
  const parser = new Parser(inputName, input);
  const term = parser.parseTerm();
  const next = parser.peekTokenAt(0);
  if (next.type !== "EOF") {
    throw new ParsingError(
      inputName,
      next.start,
      `Unexpected token at end of input: '${next.value}'`
    );
  }
  return term;
}

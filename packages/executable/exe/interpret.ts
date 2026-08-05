import packageConfig from "@/packageInfo.json";
import { argument, command, constant, object, or, string } from "@optique/core";
import { path, run } from "@optique/run";
import {
  interpret,
  parseTerm,
  printTerm,
  switchDiscriminatedUnion,
  type Term,
} from "common";
import fs from "fs";

const args = run(
  or(
    command(
      "file",
      object({
        type: constant("file"),
        file: argument(path({ metavar: "<file>", mustExist: true })),
      })
    ),
    command(
      "term",
      object({
        type: constant("term"),
        term: argument(string({ metavar: "<term>" })),
      })
    )
  ),
  {
    help: "both",
    version: packageConfig.version,
    author: [{ type: "text", text: packageConfig.name }],
  }
);

try {
  const t: Term = switchDiscriminatedUnion(args, "type", {
    file: (args) =>
      parseTerm(args.file, fs.readFileSync(args.file, { encoding: "utf-8" })),
    term: (args) => parseTerm("stdin", args.term),
  });
  const v = interpret([], t, "eval");
  console.log(printTerm(v));
} catch (err) {
  console.error(err);
  process.exit(1);
}

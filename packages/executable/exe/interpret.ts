import packageConfig from "@/packageInfo.json";
import { argument, command, constant, object, or, string } from "@optique/core";
import { path, run } from "@optique/run";
import {
  interpret,
  parseTerm,
  printTerm,
  switchDiscriminatedUnion,
  Term,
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

switchDiscriminatedUnion(args, "type", {
  file: (args) => {
    const content = fs.readFileSync(args.file, { encoding: "utf-8" });
    const t: Term = parseTerm(args.file, content);
    const v = interpret([], t, "eval");
    console.log(printTerm(v));
  },
  term: (_args) => {},
});

// if(args.)

// args

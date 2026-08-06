import { EnvParser, EnvSchema } from "../src/EnvSchema";
import { argument, object } from "@optique/core";
import { path, run } from "@optique/run";
import { do_ } from "common";
import fs from "fs";
import Value from "typebox/value";
import { parseEnv } from "util";

const args = run(
  object({
    filepath: argument(path({ metavar: "<env>", allowCreate: true }), {
      description: [
        {
          type: "text",
          text: "Filepath of the environment file to initialize.",
        },
      ],
    }),
  }),
  { help: "both" }
);

const initialEnv: object = do_(() => {
  if (!fs.existsSync(args.filepath)) {
    return {};
  }

  console.log("Preserving the environment variables in the existing file.");
  return parseEnv(fs.readFileSync(args.filepath, { encoding: "utf-8" }));
});

export const env = EnvParser.Parse(Value.Default(EnvSchema, { ...initialEnv }));

console.log("Initialized environment values:");
console.log(JSON.stringify(env, null, 4));

fs.writeFileSync(
  args.filepath,
  Object.entries(env)
    .map(([k, v]) => `${k}=${JSON.stringify(v)}`)
    .join("\n") + "\n"
);

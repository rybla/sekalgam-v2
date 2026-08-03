import { EnvSchema } from "@/EnvSchema";
import { argument, object } from "@optique/core";
import { path, run } from "@optique/run";
import fs from "fs";
import Value from "typebox/value";

const args = run(
  object({
    filepath: argument(
      path({ metavar: "<env>", allowCreate: true, mustNotExist: true }),
      {
        description: [
          {
            type: "text",
            text: "Filepath of the environment file to initialize.",
          },
        ],
      }
    ),
  }),
  { help: "both" }
);

export const env = Value.Create(EnvSchema);

console.log("Initialized environment values:");
console.log(JSON.stringify(env, null, 4));

fs.writeFileSync(
  args.filepath,
  Object.entries(env)
    .map(([k, v]) => `${k}=${JSON.stringify(v)}`)
    .join("\n") + "\n"
);

import { greet } from "@/index";
import packageConfig from "@/packageInfo.json";
import { object, option, string } from "@optique/core";
import { run } from "@optique/run";

const args = run(
  object({
    name: option("--name", string()),
  }),
  {
    help: "both",
    version: packageConfig.version,
    author: [{ type: "text", text: packageConfig.name }],
  },
);

console.log(greet(args.name));

import Value from "typebox/value";
import { EnvParser, EnvSchema } from "./EnvSchema";

const env = EnvParser.Parse(Value.Default(EnvSchema, { ...process.env }));
export default env;

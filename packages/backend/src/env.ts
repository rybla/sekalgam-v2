import Value from "typebox/value";
import { EnvParser, EnvSchema } from "@/EnvSchema";

export default EnvParser.Parse(Value.Default(EnvSchema, { ...process.env }));

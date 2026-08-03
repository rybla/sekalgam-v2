import { EnvParser } from "@/EnvSchema";

export const env = EnvParser.Parse(process.env);

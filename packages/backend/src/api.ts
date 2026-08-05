import type { EndpointName, Endpoints } from "common";

/**
 * Handle API endpoint.
 * @param name Endpoint name.
 * @param input Endpoint input.
 * @returns Endpoint output.
 */
export const handleEndpoint = async <Name extends EndpointName>(
  name: Name,
  input: Endpoints[Name]["input"]
): Promise<Endpoints[Name]["output"]> => {
  if (name === "test") {
    return input;
  }
  throw new Error("TODO");
};

import AppLayout from "@/layout/AppLayout";
import { Text } from "@mantine/core";

/**
 * The "SimpleInterpreter" page.
 * @returns the rendered "SimpleInterpreter" page component.
 */
export default function SimpleInterpreter() {
  return (
    <AppLayout title={"SimpleInterpreter"}>
      <Text>{"SimpleInterpreter page content"}</Text>
    </AppLayout>
  );
}

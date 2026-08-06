import AppLayout from "../layout/AppLayout";
import { Text } from "@mantine/core";

/**
 * The "About" page.
 * @returns the rendered "About" page component.
 */
export default function About() {
  return (
    <AppLayout title={"About"}>
      <Text>About page content</Text>
    </AppLayout>
  );
}

import { Anchor, Container, Stack } from "@mantine/core";
import { Link } from "react-router-dom";
import AppLayout from "../layout/AppLayout";

/**
 * The "Home" page.
 * @returns the rendered "Home" page component.
 */
export default function Home() {
  return (
    <AppLayout title={"Home"}>
      <Container size="lg" py="lg">
        <Stack gap="0">
          <Anchor p="sm" component={Link} to={"/tool/SimpleInterpreter"}>
            {"tool/SimpleInterpreter"}
          </Anchor>
        </Stack>
      </Container>
    </AppLayout>
  );
}

import { Anchor } from "@mantine/core";
import { Link } from "react-router-dom";
import AppLayout from "../layout/AppLayout";

/**
 * The "Home" page.
 * @returns the rendered "Home" page component.
 */
export default function Home() {
  return (
    <AppLayout title={"Home"}>
      <Anchor component={Link} to={"/tool/SimpleInterpreter"}>
        {"tool/Interpreter"}
      </Anchor>
    </AppLayout>
  );
}

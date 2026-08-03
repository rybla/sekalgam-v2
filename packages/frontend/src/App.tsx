import { Router } from "@/Router";
import { listeners, shikiAdapter } from "@/shiki";
import { theme } from "@/theme";
import { CodeHighlightAdapterProvider } from "@mantine/code-highlight";
import "@mantine/code-highlight/styles.css";
import { ColorSchemeScript, MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { useEffect, useState } from "react";

/**
 * The main application component, which sets up the Mantine UI provider and the router.
 * @returns The rendered application component.
 */
export default function App() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const listener = () => setTick((t) => t + 1);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  // Suppress unused state warning/error by evaluating tick
  void tick;

  return (
    <MantineProvider theme={theme}>
      <ColorSchemeScript />
      <CodeHighlightAdapterProvider adapter={shikiAdapter}>
        <Router />
      </CodeHighlightAdapterProvider>
    </MantineProvider>
  );
}

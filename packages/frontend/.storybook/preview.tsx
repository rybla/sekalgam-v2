import { shikiAdapter } from "@/shiki";
import { theme } from "@/theme";
import { CodeHighlightAdapterProvider } from "@mantine/code-highlight";
import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import type { Preview } from "@storybook/react-vite";

const preview: Preview = {
  parameters: {
    layout: "fullscreen",
    options: {
      showPanel: false,
    },
    backgrounds: { disable: true },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "error",
    },
  },

  globalTypes: {
    theme: {
      name: "Theme",
      description: "Mantine color scheme",
      defaultValue: "light",
      toolbar: {
        icon: "mirror",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
      },
    },
  },

  decorators: [
    (renderStory, context) => {
      const scheme = (context.globals["theme"] || "light") as "light" | "dark";

      return (
        <MantineProvider
          theme={theme}
          defaultColorScheme={scheme}
          forceColorScheme={scheme}
        >
          <CodeHighlightAdapterProvider adapter={shikiAdapter}>
            {renderStory()}
          </CodeHighlightAdapterProvider>
        </MantineProvider>
      );
    },
  ],
};

export default preview;

import ThemeToggle from "@/component/ThemeToggle";
import { Box } from "@mantine/core";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof ThemeToggle> = {
  title: "Component/ThemeToggle",
  component: ThemeToggle,
  decorators: [
    (Story) => (
      <Box p="xl" maw={500} mx="auto">
        <Story />
      </Box>
    ),
  ],
  args: {},
};

export default meta;
type Story = StoryObj<typeof ThemeToggle>;

export const Default: Story = {};

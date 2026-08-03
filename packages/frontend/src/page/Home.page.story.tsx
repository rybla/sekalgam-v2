import Home from "@/page/Home.page";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof Home> = {
  title: "Page/Home",
  component: Home,
  decorators: [(Story) => <Story />],
  args: {},
};

export default meta;
type Story = StoryObj<typeof Home>;

export const Default: Story = {};

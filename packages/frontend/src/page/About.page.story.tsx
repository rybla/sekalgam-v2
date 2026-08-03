import About from "@/page/About.page";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof About> = {
  title: "Page/About",
  component: About,
  decorators: [
    (Story) => <Story />,
  ],
  args: {},
};

export default meta;
type Story = StoryObj<typeof About>;

export const Default: Story = {};

import About from "@/page/About.page";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router-dom";

const meta: Meta<typeof About> = {
  title: "Page/About",
  component: About,
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={["/About"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {},
};

export default meta;
type Story = StoryObj<typeof About>;

export const Default: Story = {};

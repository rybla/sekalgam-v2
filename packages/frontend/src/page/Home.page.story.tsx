import Home from "@/page/Home.page";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router-dom";

const meta: Meta<typeof Home> = {
  title: "Page/Home",
  component: Home,
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={["/Home"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {},
};

export default meta;
type Story = StoryObj<typeof Home>;

export const Default: Story = {};

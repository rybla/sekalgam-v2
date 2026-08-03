import Interpreter from "@/page/tool/Interpreter.page";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router-dom";

const meta: Meta<typeof Interpreter> = {
  title: "Page/Interpreter",
  component: Interpreter,
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={["/tool/Interpreter"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {},
};

export default meta;
type Story = StoryObj<typeof Interpreter>;

export const Default: Story = {};

import SimpleInterpreter from "./SimpleInterpreter.page";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router-dom";

const meta: Meta<typeof SimpleInterpreter> = {
  title: "Page/SimpleInterpreter",
  component: SimpleInterpreter,
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={["/tool/SimpleInterpreter"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {},
};

export default meta;
type Story = StoryObj<typeof SimpleInterpreter>;

export const Default: Story = {};

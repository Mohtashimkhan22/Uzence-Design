import type { Meta, StoryObj } from "@storybook/react";
import { InputField } from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  args: {
    label: "Username",
    placeholder: "Enter text",
    variant: "outlined",
    size: "md",
  },
};
export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {};

export const ErrorState: Story = {
  args: {
    invalid: true,
    errorMessage: "This field is required",
  },
};

export const Password: Story = {
  args: {
    label: "Password",
    type: "password",
  },
};

export const Loading: Story = {
  args: {
    loading: true,
  },
};

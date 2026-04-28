import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Input',
  component: 'heph-input',
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'email', 'number', 'tel', 'search', 'url'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    required: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    size: 'md',
  },
  render: (args) => html`
    <heph-input
      label="${args.label}"
      placeholder="${args.placeholder}"
      size="${args.size}"
    ></heph-input>
  `,
};

export const WithHint: Story = {
  render: () => html`
    <heph-input
      label="Email"
      type="email"
      placeholder="you@example.com"
      hint="We'll never share your email with anyone."
    ></heph-input>
  `,
};

export const WithError: Story = {
  render: () => html`
    <heph-input
      label="Password"
      type="password"
      value="short"
      error="Password must be at least 8 characters"
    ></heph-input>
  `,
};

export const Disabled: Story = {
  render: () => html`
    <heph-input label="Disabled Input" disabled value="Cannot edit this"></heph-input>
  `,
};

export const Required: Story = {
  render: () => html`
    <heph-input label="Required Field" required placeholder="This field is required"></heph-input>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <heph-input size="sm" label="Small"></heph-input>
      <heph-input size="md" label="Medium"></heph-input>
      <heph-input size="lg" label="Large"></heph-input>
    </div>
  `,
};

export const Password: Story = {
  render: () => html`
    <heph-input label="Password" type="password" placeholder="Enter password"></heph-input>
  `,
};

export const Search: Story = {
  render: () => html`
    <heph-input type="search" placeholder="Search..."></heph-input>
  `,
};
import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Textarea',
  component: 'heph-textarea',
  tags: ['autodocs'],
  argTypes: {
    rows: { control: 'number' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    required: { control: 'boolean' },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    label: 'Message',
    placeholder: 'Enter your message...',
    rows: 4,
    size: 'md',
  },
  render: (args) => html`
    <heph-textarea
      label="${args.label}"
      placeholder="${args.placeholder}"
      rows="${args.rows}"
      size="${args.size}"
    ></heph-textarea>
  `,
};

export const WithHint: Story = {
  render: () => html`
    <heph-textarea
      label="Description"
      placeholder="Describe your project..."
      hint="Max 500 characters"
      rows="5"
    ></heph-textarea>
  `,
};

export const WithError: Story = {
  render: () => html`
    <heph-textarea
      label="Bio"
      value="Ab"
      error="Bio must be at least 10 characters"
      rows="3"
    ></heph-textarea>
  `,
};

export const Disabled: Story = {
  render: () => html`
    <heph-textarea
      label="Disabled"
      disabled
      value="Cannot edit this"
      rows="3"
    ></heph-textarea>
  `,
};

export const Required: Story = {
  render: () => html`
    <heph-textarea
      label="Feedback"
      required
      placeholder="Please share your feedback..."
      rows="4"
    ></heph-textarea>
  `,
};

export const CustomRows: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <heph-textarea label="2 rows" rows="2"></heph-textarea>
      <heph-textarea label="4 rows" rows="4"></heph-textarea>
      <heph-textarea label="8 rows" rows="8"></heph-textarea>
    </div>
  `,
};

export const WithMaxLength: Story = {
  render: () => html`
    <heph-textarea
      label="Limited input"
      maxlength="100"
      hint="Maximum 100 characters"
      rows="3"
    ></heph-textarea>
  `,
};
import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Alert',
  component: 'heph-alert',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['info', 'success', 'warning', 'error'],
    },
    title: { control: 'text' },
    dismissible: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj;

export const Info: Story = {
  args: {
    variant: 'info',
    title: 'Information',
  },
  render: (args) => html`
    <heph-alert variant="${args.variant}" title="${args.title}">
      This is an informational message to help the user understand something.
    </heph-alert>
  `,
};

export const Success: Story = {
  render: () => html`
    <heph-alert variant="success" title="Success">
      Your changes have been saved successfully.
    </heph-alert>
  `,
};

export const Warning: Story = {
  render: () => html`
    <heph-alert variant="warning" title="Warning">
      Please review your input before submitting.
    </heph-alert>
  `,
};

export const Error: Story = {
  render: () => html`
    <heph-alert variant="error" title="Error">
      Something went wrong. Please try again later.
    </heph-alert>
  `,
};

export const Dismissible: Story = {
  render: () => html`
    <heph-alert variant="info" dismissible>
      This alert can be dismissed by clicking the X button.
    </heph-alert>
  `,
};

export const WithoutTitle: Story = {
  render: () => html`
    <heph-alert variant="info">
      This alert has no title, just content.
    </heph-alert>
  `,
};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <heph-alert variant="info" title="Info">Informational message</heph-alert>
      <heph-alert variant="success" title="Success">Success message</heph-alert>
      <heph-alert variant="warning" title="Warning">Warning message</heph-alert>
      <heph-alert variant="error" title="Error">Error message</heph-alert>
    </div>
  `,
};
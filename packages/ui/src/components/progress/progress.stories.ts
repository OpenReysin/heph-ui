import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Progress',
  component: 'heph-progress',
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100 } },
    max: { control: 'number' },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    variant: {
      control: { type: 'select' },
      options: ['primary', 'success', 'warning', 'error'],
    },
    showLabel: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    value: 50,
    max: 100,
    size: 'md',
    showLabel: false,
  },
  render: (args) => html`
    <heph-progress
      value="${args.value}"
      max="${args.max}"
      size="${args.size}"
      ?show-label="${args.showLabel}"
    ></heph-progress>
  `,
};

export const Primary: Story = {
  render: () => html`<heph-progress value="75" variant="primary"></heph-progress>`,
};

export const Success: Story = {
  render: () => html`<heph-progress value="100" variant="success"></heph-progress>`,
};

export const Warning: Story = {
  render: () => html`<heph-progress value="50" variant="warning"></heph-progress>`,
};

export const Error: Story = {
  render: () => html`<heph-progress value="25" variant="error"></heph-progress>`,
};

export const WithLabel: Story = {
  render: () => html`<heph-progress value="60" show-label></heph-progress>`,
};

export const Indeterminate: Story = {
  render: () => html`<heph-progress indeterminate></heph-progress>`,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <heph-progress value="50" size="sm"></heph-progress>
      <heph-progress value="50" size="md"></heph-progress>
      <heph-progress value="50" size="lg"></heph-progress>
    </div>
  `,
};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <heph-progress value="100" variant="primary" show-label></heph-progress>
      <heph-progress value="80" variant="success" show-label></heph-progress>
      <heph-progress value="60" variant="warning" show-label></heph-progress>
      <heph-progress value="40" variant="error" show-label></heph-progress>
    </div>
  `,
};
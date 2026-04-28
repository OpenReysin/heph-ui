import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Checkbox',
  component: 'heph-checkbox',
  tags: ['autodocs'],
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;

type Story = StoryObj;

export const Unchecked: Story = {
  render: () => html`
    <heph-checkbox label="I agree to the terms and conditions"></heph-checkbox>
  `,
};

export const Checked: Story = {
  render: () => html`
    <heph-checkbox checked label="Checked checkbox"></heph-checkbox>
  `,
};

export const Disabled: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
      <heph-checkbox disabled label="Disabled unchecked"></heph-checkbox>
      <heph-checkbox disabled checked label="Disabled checked"></heph-checkbox>
    </div>
  `,
};

export const Indeterminate: Story = {
  render: () => html`
    <heph-checkbox indeterminate label="Indeterminate state"></heph-checkbox>
  `,
};

export const WithoutLabel: Story = {
  render: () => html`
    <heph-checkbox></heph-checkbox>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <heph-checkbox size="sm" label="Small"></heph-checkbox>
      <heph-checkbox size="md" label="Medium"></heph-checkbox>
      <heph-checkbox size="lg" label="Large"></heph-checkbox>
    </div>
  `,
};

export const WithDescription: Story = {
  render: () => html`
    <heph-checkbox
      label="Enable notifications"
      description="Receive updates about new features and updates"
    ></heph-checkbox>
  `,
};
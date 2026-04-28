import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Switch',
  component: 'heph-switch',
  tags: ['autodocs'],
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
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
    <heph-switch label="Enable dark mode"></heph-switch>
  `,
};

export const Checked: Story = {
  render: () => html`
    <heph-switch checked label="Notifications enabled"></heph-switch>
  `,
};

export const Disabled: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
      <heph-switch disabled label="Disabled off"></heph-switch>
      <heph-switch disabled checked label="Disabled on"></heph-switch>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <heph-switch size="sm" label="Small"></heph-switch>
      <heph-switch size="md" label="Medium"></heph-switch>
      <heph-switch size="lg" label="Large"></heph-switch>
    </div>
  `,
};

export const WithoutLabel: Story = {
  render: () => html`
    <heph-switch></heph-switch>
  `,
};
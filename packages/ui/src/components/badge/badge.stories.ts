import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Badge',
  component: 'heph-badge',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['neutral', 'primary', 'success', 'warning', 'error', 'info'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    dot: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    variant: 'primary',
    size: 'md',
  },
  render: (args) => html`
    <heph-badge variant="${args.variant}" size="${args.size}">
      Badge Label
    </heph-badge>
  `,
};

export const Variants: Story = {
  render: () => html`
    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
      <heph-badge variant="neutral">Neutral</heph-badge>
      <heph-badge variant="primary">Primary</heph-badge>
      <heph-badge variant="success">Success</heph-badge>
      <heph-badge variant="warning">Warning</heph-badge>
      <heph-badge variant="error">Error</heph-badge>
      <heph-badge variant="info">Info</heph-badge>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 0.5rem; align-items: baseline;">
      <heph-badge size="sm">Small</heph-badge>
      <heph-badge size="md">Medium</heph-badge>
      <heph-badge size="lg">Large</heph-badge>
    </div>
  `,
};

export const Dot: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; flex-direction: column;">
      <div style="display: flex; gap: 0.5rem; align-items: center;">
        <heph-badge dot variant="success">Online</heph-badge>
        <heph-badge dot variant="error">Offline</heph-badge>
        <heph-badge dot variant="warning">Away</heph-badge>
      </div>
      <div style="display: flex; gap: 0.5rem; align-items: center;">
        <heph-badge dot variant="success" size="sm">Small</heph-badge>
        <heph-badge dot variant="success" size="md">Medium</heph-badge>
        <heph-badge dot variant="success" size="lg">Large</heph-badge>
      </div>
    </div>
  `,
};

export const WithButton: Story = {
  render: () => html`
    <heph-button>
      Notifications
      <heph-badge variant="error" slot="right" style="margin-left: 0.5rem;">3</heph-badge>
    </heph-button>
  `,
};
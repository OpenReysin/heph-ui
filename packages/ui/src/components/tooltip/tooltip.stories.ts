import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Tooltip',
  component: 'heph-tooltip',
  tags: ['autodocs'],
  argTypes: {
    position: {
      control: { type: 'select' },
      options: ['top', 'bottom', 'left', 'right'],
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'dark', 'light', 'success', 'warning', 'error'],
    },
    delay: { control: 'number' },
    showArrow: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    content: 'This is a tooltip',
    position: 'top',
    variant: 'default',
    showArrow: true,
    delay: 200,
  },
  render: (args) => html`
    <div style="padding: 2rem; display: flex; justify-content: center;">
      <heph-tooltip
        content="${args.content}"
        position="${args.position}"
        variant="${args.variant}"
        ?show-arrow="${args.showArrow}"
        delay="${args.delay}"
      >
        <heph-button>Hover me</heph-button>
      </heph-tooltip>
    </div>
  `,
};

export const Top: Story = {
  render: () => html`
    <div style="padding: 2rem; display: flex; justify-content: center;">
      <heph-tooltip content="Tooltip on top" position="top">
        <heph-button>Top</heph-button>
      </heph-tooltip>
    </div>
  `,
};

export const Bottom: Story = {
  render: () => html`
    <div style="padding: 2rem; display: flex; justify-content: center;">
      <heph-tooltip content="Tooltip on bottom" position="bottom">
        <heph-button>Bottom</heph-button>
      </heph-tooltip>
    </div>
  `,
};

export const Left: Story = {
  render: () => html`
    <div style="padding: 2rem; display: flex; justify-content: center;">
      <heph-tooltip content="Tooltip on left" position="left">
        <heph-button>Left</heph-button>
      </heph-tooltip>
    </div>
  `,
};

export const Right: Story = {
  render: () => html`
    <div style="padding: 2rem; display: flex; justify-content: center;">
      <heph-tooltip content="Tooltip on right" position="right">
        <heph-button>Right</heph-button>
      </heph-tooltip>
    </div>
  `,
};

export const Variants: Story = {
  render: () => html`
    <div style="padding: 2rem; display: flex; gap: 1rem; justify-content: center;">
      <heph-tooltip content="Default" variant="default">
        <heph-button variant="outline">Default</heph-button>
      </heph-tooltip>
      <heph-tooltip content="Dark" variant="dark">
        <heph-button variant="outline">Dark</heph-button>
      </heph-tooltip>
      <heph-tooltip content="Light" variant="light">
        <heph-button variant="outline">Light</heph-button>
      </heph-tooltip>
      <heph-tooltip content="Success" variant="success">
        <heph-button variant="outline">Success</heph-button>
      </heph-tooltip>
      <heph-tooltip content="Warning" variant="warning">
        <heph-button variant="outline">Warning</heph-button>
      </heph-tooltip>
      <heph-tooltip content="Error" variant="error">
        <heph-button variant="outline">Error</heph-button>
      </heph-tooltip>
    </div>
  `,
};

export const NoArrow: Story = {
  render: () => html`
    <div style="padding: 2rem; display: flex; justify-content: center;">
      <heph-tooltip content="No arrow tooltip" show-arrow="false">
        <heph-button>No Arrow</heph-button>
      </heph-tooltip>
    </div>
  `,
};

export const AllPositions: Story = {
  render: () => html`
    <div style="padding: 2rem;">
      <div style="display: flex; justify-content: center; gap: 2rem; margin-bottom: 2rem;">
        <heph-tooltip content="Top tooltip" position="top">
          <heph-button variant="outline">Top</heph-button>
        </heph-tooltip>
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <heph-tooltip content="Left tooltip" position="left">
          <heph-button variant="outline">Left</heph-button>
        </heph-tooltip>
        <heph-tooltip content="Right tooltip" position="right">
          <heph-button variant="outline">Right</heph-button>
        </heph-tooltip>
      </div>
      <div style="display: flex; justify-content: center; gap: 2rem; margin-top: 2rem;">
        <heph-tooltip content="Bottom tooltip" position="bottom">
          <heph-button variant="outline">Bottom</heph-button>
        </heph-tooltip>
      </div>
    </div>
  `,
};

export const WithIcon: Story = {
  render: () => html`
    <div style="padding: 2rem; display: flex; gap: 1rem; align-items: center;">
      <heph-tooltip content="Information tooltip">
        <heph-button variant="ghost" style="width: 40px; padding: 0;">
          <span style="font-size: 1.25rem;">ℹ️</span>
        </heph-button>
      </heph-tooltip>
      <heph-tooltip content="Help tooltip">
        <heph-button variant="ghost" style="width: 40px; padding: 0;">
          <span style="font-size: 1.25rem;">❓</span>
        </heph-button>
      </heph-tooltip>
    </div>
  `,
};
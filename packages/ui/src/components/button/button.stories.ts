import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Button',
  component: 'heph-button',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'outline', 'ghost'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    disabled: false,
  },
  render: (args) => html`
    <heph-button
      variant="${args.variant}"
      size="${args.size}"
      ?disabled="${args.disabled}"
    >
      Primary Button
    </heph-button>
  `,
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    size: 'md',
  },
  render: (args) => html`
    <heph-button variant="${args.variant}" size="${args.size}">
      Secondary Button
    </heph-button>
  `,
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    size: 'md',
  },
  render: (args) => html`
    <heph-button variant="${args.variant}" size="${args.size}">
      Outline Button
    </heph-button>
  `,
};

export const Small: Story = {
  args: {
    variant: 'primary',
    size: 'sm',
  },
  render: (args) => html`
    <heph-button variant="${args.variant}" size="${args.size}">
      Small Button
    </heph-button>
  `,
};

export const Large: Story = {
  args: {
    variant: 'primary',
    size: 'lg',
  },
  render: (args) => html`
    <heph-button variant="${args.variant}" size="${args.size}">
      Large Button
    </heph-button>
  `,
};

export const Disabled: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    disabled: true,
  },
  render: (args) => html`
    <heph-button
      variant="${args.variant}"
      size="${args.size}"
      ?disabled="${args.disabled}"
    >
      Disabled Button
    </heph-button>
  `,
};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <heph-button variant="primary">Primary</heph-button>
      <heph-button variant="secondary">Secondary</heph-button>
      <heph-button variant="outline">Outline</heph-button>
      <heph-button variant="ghost">Ghost</heph-button>
    </div>
  `,
};

export const AllSizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: baseline;">
      <heph-button size="sm">Small</heph-button>
      <heph-button size="md">Medium</heph-button>
      <heph-button size="lg">Large</heph-button>
    </div>
  `,
};
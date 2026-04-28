import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Card',
  component: 'heph-card',
  tags: ['autodocs'],
  argTypes: {
    padding: {
      control: { type: 'select' },
      options: ['none', 'sm', 'md', 'lg'],
    },
    elevation: {
      control: { type: 'select' },
      options: ['none', 'sm', 'md', 'lg'],
    },
    bordered: { control: 'boolean' },
    interactive: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    padding: 'md',
    elevation: 'md',
    bordered: false,
  },
  render: (args) => html`
    <heph-card
      padding="${args.padding}"
      elevation="${args.elevation}"
      ?bordered="${args.bordered}"
    >
      <h3 slot="header">Card Title</h3>
      <p>This is the card content. You can add any content here.</p>
      <p>It supports multiple paragraphs and other elements.</p>
    </heph-card>
  `,
};

export const Bordered: Story = {
  render: () => html`
    <heph-card bordered>
      <h3 slot="header">Bordered Card</h3>
      <p>This card has a visible border.</p>
    </heph-card>
  `,
};

export const NoPadding: Story = {
  render: () => html`
    <heph-card padding="none">
      <img src="https://picsum.photos/400/200" alt="Placeholder" style="width: 100%; display: block;" />
      <div style="padding: 1rem;">
        <p>Image card with no padding - padding added to content wrapper.</p>
      </div>
    </heph-card>
  `,
};

export const Interactive: Story = {
  render: () => html`
    <heph-card interactive>
      <h3 slot="header">Interactive Card</h3>
      <p>This card is clickable and has hover effects.</p>
    </heph-card>
  `,
};

export const Elevations: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <heph-card elevation="sm" style="width: 200px;">
        <h3 slot="header">Small</h3>
        <p>Small shadow</p>
      </heph-card>
      <heph-card elevation="md" style="width: 200px;">
        <h3 slot="header">Medium</h3>
        <p>Medium shadow</p>
      </heph-card>
      <heph-card elevation="lg" style="width: 200px;">
        <h3 slot="header">Large</h3>
        <p>Large shadow</p>
      </heph-card>
    </div>
  `,
};

export const WithFooter: Story = {
  render: () => html`
    <heph-card>
      <h3 slot="header">Card with Footer</h3>
      <p>This card has content in the default slot and a footer.</p>
      <div slot="footer" style="display: flex; gap: 0.5rem; justify-content: flex-end;">
        <heph-button size="sm" variant="outline">Cancel</heph-button>
        <heph-button size="sm">Confirm</heph-button>
      </div>
    </heph-card>
  `,
};
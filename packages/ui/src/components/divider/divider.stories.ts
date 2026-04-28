import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Divider',
  component: 'heph-divider',
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
    },
    variant: {
      control: { type: 'select' },
      options: ['solid', 'dashed', 'dotted'],
    },
  },
};

export default meta;

type Story = StoryObj;

export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
    variant: 'solid',
  },
  render: (args) => html`
    <div>
      <p>Content above</p>
      <heph-divider orientation="${args.orientation}" variant="${args.variant}"></heph-divider>
      <p>Content below</p>
    </div>
  `,
};

export const Vertical: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center; height: 50px;">
      <span>Left</span>
      <heph-divider orientation="vertical"></heph-divider>
      <span>Right</span>
    </div>
  `,
};

export const Dashed: Story = {
  render: () => html`
    <heph-divider variant="dashed"></heph-divider>
  `,
};

export const Dotted: Story = {
  render: () => html`
    <heph-divider variant="dotted"></heph-divider>
  `,
};

export const InCard: Story = {
  render: () => html`
    <heph-card>
      <p>Top content</p>
      <heph-divider></heph-divider>
      <p>Bottom content</p>
    </heph-card>
  `,
};

export const WithText: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 1rem;">
      <span>Section 1</span>
      <heph-divider style="flex: 1;"></heph-divider>
      <span>Section 2</span>
    </div>
  `,
};
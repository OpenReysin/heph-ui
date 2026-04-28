import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Avatar',
  component: 'heph-avatar',
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl'],
    },
    shape: {
      control: { type: 'select' },
      options: ['circle', 'square', 'rounded'],
    },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=1',
    alt: 'User avatar',
    size: 'md',
    shape: 'circle',
  },
  render: (args) => html`
    <heph-avatar
      src="${args.src}"
      alt="${args.alt}"
      size="${args.size}"
      shape="${args.shape}"
    ></heph-avatar>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: flex-end;">
      <heph-avatar src="https://i.pravatar.cc/150?img=2" size="sm"></heph-avatar>
      <heph-avatar src="https://i.pravatar.cc/150?img=3" size="md"></heph-avatar>
      <heph-avatar src="https://i.pravatar.cc/150?img=4" size="lg"></heph-avatar>
      <heph-avatar src="https://i.pravatar.cc/150?img=5" size="xl"></heph-avatar>
    </div>
  `,
};

export const Shapes: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem;">
      <heph-avatar src="https://i.pravatar.cc/150?img=6" shape="circle"></heph-avatar>
      <heph-avatar src="https://i.pravatar.cc/150?img=7" shape="square"></heph-avatar>
      <heph-avatar src="https://i.pravatar.cc/150?img=8" shape="rounded"></heph-avatar>
    </div>
  `,
};

export const WithFallback: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem;">
      <heph-avatar name="John Doe"></heph-avatar>
      <heph-avatar name="Jane Smith"></heph-avatar>
      <heph-avatar name="Bob Wilson"></heph-avatar>
    </div>
  `,
};

export const WithBadge: Story = {
  render: () => html`
    <div style="position: relative; display: inline-block;">
      <heph-avatar src="https://i.pravatar.cc/150?img=10" size="lg"></heph-avatar>
      <heph-badge
        variant="success"
        dot
        style="position: absolute; bottom: 0; right: 0;"
      ></heph-badge>
    </div>
  `,
};

export const Group: Story = {
  render: () => html`
    <div style="display: flex;">
      <heph-avatar src="https://i.pravatar.cc/150?img=11" style="margin-left: -8px;"></heph-avatar>
      <heph-avatar src="https://i.pravatar.cc/150?img=12" style="margin-left: -8px;"></heph-avatar>
      <heph-avatar src="https://i.pravatar.cc/150?img=13" style="margin-left: -8px;"></heph-avatar>
    </div>
  `,
};

export const BrokenImage: Story = {
  render: () => html`
    <heph-avatar src="invalid-url" name="Fallback User"></heph-avatar>
  `,
};
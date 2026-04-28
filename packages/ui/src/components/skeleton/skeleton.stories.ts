import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Skeleton',
  component: 'heph-skeleton',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['text', 'circular', 'rectangular'],
    },
    width: { control: 'text' },
    height: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj;

export const Text: Story = {
  args: {
    variant: 'text',
    width: '100%',
    height: '1rem',
  },
  render: (args) => html`
    <heph-skeleton
      variant="${args.variant}"
      width="${args.width}"
      height="${args.height}"
    ></heph-skeleton>
  `,
};

export const Circular: Story = {
  args: {
    variant: 'circular',
    width: '48px',
    height: '48px',
  },
  render: (args) => html`
    <heph-skeleton
      variant="${args.variant}"
      width="${args.width}"
      height="${args.height}"
    ></heph-skeleton>
  `,
};

export const Rectangular: Story = {
  args: {
    variant: 'rectangular',
    width: '100%',
    height: '120px',
  },
  render: (args) => html`
    <heph-skeleton
      variant="${args.variant}"
      width="${args.width}"
      height="${args.height}"
    ></heph-skeleton>
  `,
};

export const LoadingText: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 0.5rem; width: 200px;">
      <heph-skeleton variant="text" width="100%"></heph-skeleton>
      <heph-skeleton variant="text" width="80%"></heph-skeleton>
      <heph-skeleton variant="text" width="60%"></heph-skeleton>
    </div>
  `,
};

export const LoadingCard: Story = {
  render: () => html`
    <heph-card style="width: 300px;">
      <heph-skeleton variant="rectangular" width="100%" height="120px" style="margin-bottom: 1rem;"></heph-skeleton>
      <heph-skeleton variant="text" width="70%"></heph-skeleton>
      <heph-skeleton variant="text" width="100%"></heph-skeleton>
      <heph-skeleton variant="text" width="90%"></heph-skeleton>
    </heph-card>
  `,
};

export const LoadingAvatar: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <heph-skeleton variant="circular" width="40px" height="40px"></heph-skeleton>
      <div style="flex: 1; display: flex; flex-direction: column; gap: 0.25rem;">
        <heph-skeleton variant="text" width="120px"></heph-skeleton>
        <heph-skeleton variant="text" width="80px"></heph-skeleton>
      </div>
    </div>
  `,
};
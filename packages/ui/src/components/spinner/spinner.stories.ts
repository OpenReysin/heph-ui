import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Spinner',
  component: 'heph-spinner',
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    size: 'md',
  },
  render: (args) => html`<heph-spinner size="${args.size}"></heph-spinner>`,
};

export const Small: Story = {
  render: () => html`<heph-spinner size="sm"></heph-spinner>`,
};

export const Medium: Story = {
  render: () => html`<heph-spinner size="md"></heph-spinner>`,
};

export const Large: Story = {
  render: () => html`<heph-spinner size="lg"></heph-spinner>`,
};

export const InButton: Story = {
  render: () => html`
    <heph-button>
      Loading
      <heph-spinner size="sm" slot="right"></heph-spinner>
    </heph-button>
  `,
};

export const InContext: Story = {
  render: () => html`
    <div style="display: flex; gap: 2rem; align-items: center;">
      <div>
        <p>Loading data...</p>
        <heph-spinner size="sm"></heph-spinner>
      </div>
      <div>
        <p>Processing...</p>
        <heph-spinner size="md"></heph-spinner>
      </div>
      <div>
        <p>Finalizing...</p>
        <heph-spinner size="lg"></heph-spinner>
      </div>
    </div>
  `,
};
import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Toast',
  component: 'heph-toast',
  tags: ['autodocs'],
  argTypes: {
    position: {
      control: { type: 'select' },
      options: ['top-right', 'top-left', 'bottom-right', 'bottom-left', 'top-center', 'bottom-center'],
    },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <heph-toast id="toast-default" position="bottom-right"></heph-toast>
    <heph-button id="show-toast">Show Toast</heph-button>
    <script>
      document.getElementById('show-toast').addEventListener('click', () => {
        document.getElementById('toast-default').show({
          title: 'Notification',
          description: 'This is a toast notification'
        });
      });
    </script>
  `,
};

export const Success: Story = {
  render: () => html`
    <heph-toast id="toast-success" position="bottom-right"></heph-toast>
    <heph-button id="show-success">Show Success</heph-button>
    <script>
      document.getElementById('show-success').addEventListener('click', () => {
        document.getElementById('toast-success').success('Saved!', 'Your changes have been saved successfully.');
      });
    </script>
  `,
};

export const Error: Story = {
  render: () => html`
    <heph-toast id="toast-error" position="bottom-right"></heph-toast>
    <heph-button id="show-error">Show Error</heph-button>
    <script>
      document.getElementById('show-error').addEventListener('click', () => {
        document.getElementById('toast-error').error('Error!', 'Something went wrong. Please try again.');
      });
    </script>
  `,
};

export const Warning: Story = {
  render: () => html`
    <heph-toast id="toast-warning" position="bottom-right"></heph-toast>
    <heph-button id="show-warning">Show Warning</heph-button>
    <script>
      document.getElementById('show-warning').addEventListener('click', () => {
        document.getElementById('toast-warning').warning('Warning', 'Please review your input before submitting.');
      });
    </script>
  `,
};

export const Positions: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
      <div>
        <p>Top Right</p>
        <heph-toast id="toast-tr" position="top-right"></heph-toast>
        <heph-button size="sm" id="show-tr">Show</heph-button>
      </div>
      <div>
        <p>Top Left</p>
        <heph-toast id="toast-tl" position="top-left"></heph-toast>
        <heph-button size="sm" id="show-tl">Show</heph-button>
      </div>
      <div>
        <p>Bottom Right</p>
        <heph-toast id="toast-br" position="bottom-right"></heph-button>
        <heph-button size="sm" id="show-br">Show</heph-button>
      </div>
      <div>
        <p>Bottom Left</p>
        <heph-toast id="toast-bl" position="bottom-left"></heph-toast>
        <heph-button size="sm" id="show-bl">Show</heph-button>
      </div>
    </div>
    <script>
      ['tr', 'tl', 'br', 'bl'].forEach(pos => {
        document.getElementById('show-' + pos).addEventListener('click', () => {
          document.getElementById('toast-' + pos).show({ title: 'Toast at ' + pos, variant: 'info' });
        });
      });
    </script>
  `,
};

export const Multiple: Story = {
  render: () => html`
    <heph-toast id="toast-multi" position="top-right"></heph-toast>
    <heph-button id="show-multi">Show Multiple</heph-button>
    <script>
      document.getElementById('show-multi').addEventListener('click', () => {
        const toast = document.getElementById('toast-multi');
        toast.info('First notification');
        setTimeout(() => toast.success('Second success!'), 200);
        setTimeout(() => toast.warning('Third warning'), 400);
      });
    </script>
  `,
};

export const NoAutoDismiss: Story = {
  render: () => html`
    <heph-toast id="toast-persistent" position="bottom-right"></heph-toast>
    <heph-button id="show-persistent">Show Persistent</heph-button>
    <script>
      document.getElementById('show-persistent').addEventListener('click', () => {
        document.getElementById('toast-persistent').show({
          title: 'Sticky Toast',
          description: 'This toast will not auto-dismiss',
          duration: 0
        });
      });
    </script>
  `,
};
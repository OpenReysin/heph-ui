import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Modal',
  component: 'heph-modal',
  tags: ['autodocs'],
  argTypes: {
    open: { control: 'boolean' },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl', 'full'],
    },
    backdrop: {
      control: { type: 'select' },
      options: ['transparent', 'dimmed', 'opaque'],
    },
    closeOnBackdrop: { control: 'boolean' },
    closeOnEscape: { control: 'boolean' },
    showCloseButton: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    open: true,
    size: 'md',
    backdrop: 'dimmed',
    closeOnBackdrop: true,
    closeOnEscape: true,
    showCloseButton: true,
  },
  render: (args) => html`
    <heph-button id="open-modal">Open Modal</heph-button>
    <heph-modal
      id="modal-default"
      ?open="${args.open}"
      size="${args.size}"
      backdrop="${args.backdrop}"
      ?close-on-backdrop="${args.closeOnBackdrop}"
      ?close-on-escape="${args.closeOnEscape}"
      ?show-close-button="${args.showCloseButton}"
    >
      <p>This is the modal content. You can add any content here.</p>
      <p>It supports multiple paragraphs and other elements.</p>
    </heph-modal>
    <script>
      document.getElementById('open-modal').addEventListener('click', () => {
        document.getElementById('modal-default').open = true;
      });
    </script>
  `,
};

export const Small: Story = {
  render: () => html`
    <heph-button id="open-sm">Small Modal</heph-button>
    <heph-modal id="modal-sm" size="sm" open>
      <p>This is a small modal with compact content.</p>
    </heph-modal>
    <script>
      document.getElementById('open-sm').addEventListener('click', () => {
        document.getElementById('modal-sm').open = true;
      });
    </script>
  `,
};

export const Large: Story = {
  render: () => html`
    <heph-button id="open-lg">Large Modal</heph-button>
    <heph-modal id="modal-lg" size="lg" open>
      <p>This is a large modal for displaying more content.</p>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
    </heph-modal>
    <script>
      document.getElementById('open-lg').addEventListener('click', () => {
        document.getElementById('modal-lg').open = true;
      });
    </script>
  `,
};

export const WithHeader: Story = {
  render: () => html`
    <heph-button id="open-header">Modal with Header</heph-button>
    <heph-modal id="modal-header" open>
      <div slot="header">
        <h2 style="margin: 0; font-size: 1.25rem;">Custom Header</h2>
      </div>
      <p>This modal has a custom header with a title.</p>
    </heph-modal>
    <script>
      document.getElementById('open-header').addEventListener('click', () => {
        document.getElementById('modal-header').open = true;
      });
    </script>
  `,
};

export const WithFooter: Story = {
  render: () => html`
    <heph-button id="open-footer">Modal with Footer</heph-button>
    <heph-modal id="modal-footer" open>
      <p>Do you want to save your changes?</p>
      <div slot="footer">
        <heph-button variant="outline">Cancel</heph-button>
        <heph-button>Save</heph-button>
      </div>
    </heph-modal>
    <script>
      document.getElementById('open-footer').addEventListener('click', () => {
        document.getElementById('modal-footer').open = true;
      });
    </script>
  `,
};

export const NoCloseButton: Story = {
  render: () => html`
    <heph-button id="open-no-close">No Close Button</heph-button>
    <heph-modal id="modal-no-close" open show-close-button="false">
      <p>This modal has no close button.</p>
      <p>You can still close it with Escape or backdrop click.</p>
    </heph-modal>
    <script>
      document.getElementById('open-no-close').addEventListener('click', () => {
        document.getElementById('modal-no-close').open = true;
      });
    </script>
  `,
};

export const ConfirmationDialog: Story = {
  render: () => html`
    <heph-button id="open-confirm">Confirm Delete</heph-button>
    <heph-modal id="modal-confirm" size="sm" open>
      <div slot="header">
        <h2 style="margin: 0;">Delete Item?</h2>
      </div>
      <p>Are you sure you want to delete this item? This action cannot be undone.</p>
      <div slot="footer">
        <heph-button variant="outline">Cancel</heph-button>
        <heph-button variant="primary">Delete</heph-button>
      </div>
    </heph-modal>
    <script>
      document.getElementById('open-confirm').addEventListener('click', () => {
        document.getElementById('modal-confirm').open = true;
      });
    </script>
  `,
};

export const FullScreen: Story = {
  render: () => html`
    <heph-button id="open-full">Full Screen Modal</heph-button>
    <heph-modal id="modal-full" size="full" open>
      <div slot="header">
        <h2 style="margin: 0;">Full Screen Modal</h2>
      </div>
      <p>This modal takes up the full viewport.</p>
      <div slot="footer">
        <heph-button variant="outline">Close</heph-button>
      </div>
    </heph-modal>
    <script>
      document.getElementById('open-full').addEventListener('click', () => {
        document.getElementById('modal-full').open = true;
      });
    </script>
  `,
};

export const TransparentBackdrop: Story = {
  render: () => html`
    <heph-button id="open-transparent">Transparent Backdrop</heph-button>
    <heph-modal id="modal-transparent" open backdrop="transparent">
      <p>This modal has a transparent backdrop.</p>
    </heph-modal>
    <script>
      document.getElementById('open-transparent').addEventListener('click', () => {
        document.getElementById('modal-transparent').open = true;
      });
    </script>
  `,
};
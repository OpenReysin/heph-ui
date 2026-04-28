import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Menu',
  component: 'heph-menu',
  tags: ['autodocs'],
  argTypes: {
    items: { control: 'object' },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    open: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj;

const basicItems = [
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'profile', label: 'Profile' },
  { value: 'settings', label: 'Settings' },
  { value: 'logout', label: 'Logout' },
];

export const Default: Story = {
  args: {
    items: basicItems,
    size: 'md',
    open: true,
  },
  render: (args) => html`
    <heph-menu
      .items="${args.items}"
      size="${args.size}"
      ?open="${args.open}"
    ></heph-menu>
  `,
};

export const WithIcons: Story = {
  render: () => html`
    <heph-menu
      open
      .items="${
        [
          { value: 'home', label: 'Home', icon: '🏠' },
          { value: 'explore', label: 'Explore', icon: '🔍' },
          { value: 'notifications', label: 'Notifications', icon: '🔔' },
        ]
      }"
    ></heph-menu>
  `,
};

export const WithSeparator: Story = {
  render: () => html`
    <heph-menu
      open
      .items="${
        [
          { value: 'new', label: 'New File' },
          { value: 'open', label: 'Open File' },
          { separator: true },
          { value: 'save', label: 'Save' },
          { value: 'saveas', label: 'Save As...' },
        ]
      }"
    ></heph-menu>
  `,
};

export const WithLabels: Story = {
  render: () => html`
    <heph-menu
      open
      .items="${
        [
          { labelText: 'Account' },
          { value: 'profile', label: 'Profile' },
          { value: 'preferences', label: 'Preferences' },
          { separator: true },
          { labelText: 'Support' },
          { value: 'help', label: 'Help Center' },
          { value: 'about', label: 'About' },
        ]
      }"
    ></heph-menu>
  `,
};

export const WithDisabledItems: Story = {
  render: () => html`
    <heph-menu
      open
      .items="${
        [
          { value: 'active', label: 'Available' },
          { value: 'disabled1', label: 'Disabled option', disabled: true },
          { value: 'active2', label: 'Another available' },
        ]
      }"
    ></heph-menu>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 2rem;">
      <div>
        <p>Small</p>
        <heph-menu size="sm" open .items="${basicItems.slice(0, 2)}"></heph-menu>
      </div>
      <div>
        <p>Medium</p>
        <heph-menu size="md" open .items="${basicItems.slice(0, 2)}"></heph-menu>
      </div>
      <div>
        <p>Large</p>
        <heph-menu size="lg" open .items="${basicItems.slice(0, 2)}"></heph-menu>
      </div>
    </div>
  `,
};
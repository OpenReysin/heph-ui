import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Tabs',
  component: 'heph-tabs',
  tags: ['autodocs'],
  argTypes: {
    items: { control: 'object' },
    activeTab: { control: 'text' },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    vertical: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj;

const defaultItems = [
  { value: 'tab1', label: 'Tab 1' },
  { value: 'tab2', label: 'Tab 2' },
  { value: 'tab3', label: 'Tab 3' },
];

export const Default: Story = {
  args: {
    items: defaultItems,
    activeTab: 'tab1',
    size: 'md',
    vertical: false,
  },
  render: (args) => html`
    <heph-tabs
      .items="${args.items}"
      active-tab="${args.activeTab}"
      size="${args.size}"
      ?vertical="${args.vertical}"
    >
      <div slot="tab-tab1">Content for Tab 1</div>
      <div slot="tab-tab2">Content for Tab 2</div>
      <div slot="tab-tab3">Content for Tab 3</div>
    </heph-tabs>
  `,
};

export const WithIcons: Story = {
  render: () => html`
    <heph-tabs
      .items="${
        [
          { value: 'home', label: 'Home', icon: '🏠' },
          { value: 'settings', label: 'Settings', icon: '⚙️' },
          { value: 'profile', label: 'Profile', icon: '👤' },
        ]
      }"
      active-tab="home"
    >
      <div slot="tab-home">Home content</div>
      <div slot="tab-settings">Settings content</div>
      <div slot="tab-profile">Profile content</div>
    </heph-tabs>
  `,
};

export const DisabledTab: Story = {
  render: () => html`
    <heph-tabs
      .items="${
        [
          { value: 'enabled1', label: 'Enabled 1' },
          { value: 'disabled', label: 'Disabled', disabled: true },
          { value: 'enabled2', label: 'Enabled 2' },
        ]
      }"
      active-tab="enabled1"
    >
      <div slot="tab-enabled1">Content 1</div>
      <div slot="tab-disabled">This tab is disabled</div>
      <div slot="tab-enabled2">Content 2</div>
    </heph-tabs>
  `,
};

export const Vertical: Story = {
  render: () => html`
    <heph-tabs
      .items="${defaultItems}"
      active-tab="tab1"
      vertical
      style="height: 200px;"
    >
      <div slot="tab-tab1">Vertical Tab 1 Content</div>
      <div slot="tab-tab2">Vertical Tab 2 Content</div>
      <div slot="tab-tab3">Vertical Tab 3 Content</div>
    </heph-tabs>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <heph-tabs .items="${defaultItems}" active-tab="tab1" size="sm">
        <div slot="tab-tab1">Small tabs</div>
        <div slot="tab-tab2">Tab 2</div>
        <div slot="tab-tab3">Tab 3</div>
      </heph-tabs>
      <heph-tabs .items="${defaultItems}" active-tab="tab1" size="lg">
        <div slot="tab-tab1">Large tabs</div>
        <div slot="tab-tab2">Tab 2</div>
        <div slot="tab-tab3">Tab 3</div>
      </heph-tabs>
    </div>
  `,
};
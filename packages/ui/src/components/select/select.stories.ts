import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Select',
  component: 'heph-select',
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj;

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

export const Default: Story = {
  args: {
    label: 'Select Option',
    placeholder: 'Choose an option',
    size: 'md',
  },
  render: (args) => html`
    <heph-select
      label="${args.label}"
      placeholder="${args.placeholder}"
      size="${args.size}"
      .options="${options}"
    ></heph-select>
  `,
};

export const WithValue: Story = {
  render: () => html`
    <heph-select
      label="Already Selected"
      value="option2"
      .options="${options}"
    ></heph-select>
  `,
};

export const Disabled: Story = {
  render: () => html`
    <heph-select
      label="Disabled Select"
      disabled
      .options="${options}"
    ></heph-select>
  `,
};

export const Required: Story = {
  render: () => html`
    <heph-select
      label="Required Field"
      required
      .options="${options}"
    ></heph-select>
  `,
};

export const WithError: Story = {
  render: () => html`
    <heph-select
      label="Invalid Selection"
      error="Please select an option"
      .options="${options}"
    ></heph-select>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <heph-select size="sm" label="Small" .options="${options}"></heph-select>
      <heph-select size="md" label="Medium" .options="${options}"></heph-select>
      <heph-select size="lg" label="Large" .options="${options}"></heph-select>
    </div>
  `,
};
import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/RadioGroup',
  component: 'heph-radio-group',
  tags: ['autodocs'],
  argTypes: {
    options: { control: 'object' },
    value: { control: 'text' },
    disabled: { control: 'boolean' },
    vertical: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj;

const colorOptions = [
  { value: 'red', label: 'Red' },
  { value: 'green', label: 'Green' },
  { value: 'blue', label: 'Blue' },
];

export const Default: Story = {
  args: {
    label: 'Select a color',
    options: colorOptions,
    value: '',
    vertical: false,
  },
  render: (args) => html`
    <heph-radio-group
      label="${args.label}"
      .options="${args.options}"
      value="${args.value}"
      ?vertical="${args.vertical}"
    ></heph-radio-group>
  `,
};

export const WithSelection: Story = {
  render: () => html`
    <heph-radio-group
      label="Favorite fruit"
      .options="${
        [
          { value: 'apple', label: 'Apple' },
          { value: 'banana', label: 'Banana' },
          { value: 'orange', label: 'Orange' },
        ]
      }"
      value="banana"
    ></heph-radio-group>
  `,
};

export const Vertical: Story = {
  render: () => html`
    <heph-radio-group
      label="Payment method"
      .options="${
        [
          { value: 'card', label: 'Credit Card' },
          { value: 'paypal', label: 'PayPal' },
          { value: 'bank', label: 'Bank Transfer' },
        ]
      }"
      vertical
    ></heph-radio-group>
  `,
};

export const Horizontal: Story = {
  render: () => html`
    <heph-radio-group
      label="Shipping"
      .options="${
        [
          { value: 'standard', label: 'Standard' },
          { value: 'express', label: 'Express' },
          { value: 'overnight', label: 'Overnight' },
        ]
      }"
    ></heph-radio-group>
  `,
};

export const Disabled: Story = {
  render: () => html`
    <heph-radio-group
      label="Disabled options"
      .options="${colorOptions}"
      disabled
      value="red"
    ></heph-radio-group>
  `,
};

export const WithDisabledOption: Story = {
  render: () => html`
    <heph-radio-group
      label="Some disabled options"
      .options="${
        [
          { value: 'option1', label: 'Option 1' },
          { value: 'option2', label: 'Option 2', disabled: true },
          { value: 'option3', label: 'Option 3' },
        ]
      }"
      value="option1"
    ></heph-radio-group>
  `,
};

export const Required: Story = {
  render: () => html`
    <heph-radio-group
      label="Please select one"
      .options="${colorOptions}"
      required
    ></heph-radio-group>
  `,
};
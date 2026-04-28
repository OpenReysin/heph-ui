import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Table',
  component: 'heph-table',
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'striped', 'bordered', 'hover'],
    },
    selectable: { control: 'boolean' },
    sortable: { control: 'boolean' },
    paginated: { control: 'boolean' },
    pageSize: { control: 'number' },
  },
};

export default meta;

type Story = StoryObj;

const columns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'status', label: 'Status' },
];

const data = [
  { name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
  { name: 'Bob Wilson', email: 'bob@example.com', role: 'Editor', status: 'Inactive' },
  { name: 'Alice Brown', email: 'alice@example.com', role: 'User', status: 'Active' },
  { name: 'Charlie Davis', email: 'charlie@example.com', role: 'Admin', status: 'Active' },
];

export const Default: Story = {
  args: {
    columns,
    data,
    size: 'md',
    variant: 'default',
    selectable: false,
    sortable: false,
    paginated: false,
  },
  render: (args) => html`
    <heph-table
      .columns="${args.columns}"
      .data="${args.data}"
      size="${args.size}"
      variant="${args.variant}"
      ?selectable="${args.selectable}"
      ?sortable="${args.sortable}"
      ?paginated="${args.paginated}"
    ></heph-table>
  `,
};

export const Striped: Story = {
  render: () => html`
    <heph-table
      .columns="${columns}"
      .data="${data}"
      variant="striped"
    ></heph-table>
  `,
};

export const Bordered: Story = {
  render: () => html`
    <heph-table
      .columns="${columns}"
      .data="${data}"
      variant="bordered"
    ></heph-table>
  `,
};

export const Hover: Story = {
  render: () => html`
    <heph-table
      .columns="${columns}"
      .data="${data}"
      variant="hover"
    ></heph-table>
  `,
};

export const Selectable: Story = {
  render: () => html`
    <heph-table
      .columns="${columns}"
      .data="${data}"
      selectable
    ></heph-table>
  `,
};

export const Sortable: Story = {
  render: () => html`
    <heph-table
      .columns="${columns}"
      .data="${data}"
      sortable
    ></heph-table>
  `,
};

export const Paginated: Story = {
  args: {
    columns,
    data: [
      { name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
      { name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
      { name: 'Bob Wilson', email: 'bob@example.com', role: 'Editor', status: 'Inactive' },
      { name: 'Alice Brown', email: 'alice@example.com', role: 'User', status: 'Active' },
      { name: 'Charlie Davis', email: 'charlie@example.com', role: 'Admin', status: 'Active' },
      { name: 'David Lee', email: 'david@example.com', role: 'User', status: 'Active' },
      { name: 'Eve Miller', email: 'eve@example.com', role: 'Editor', status: 'Inactive' },
      { name: 'Frank Garcia', email: 'frank@example.com', role: 'User', status: 'Active' },
      { name: 'Grace Hall', email: 'grace@example.com', role: 'Admin', status: 'Active' },
      { name: 'Henry King', email: 'henry@example.com', role: 'User', status: 'Inactive' },
      { name: 'Ivy Jones', email: 'ivy@example.com', role: 'Editor', status: 'Active' },
      { name: 'Jack White', email: 'jack@example.com', role: 'User', status: 'Active' },
    ],
    paginated: true,
    pageSize: 5,
  },
  render: (args) => html`
    <heph-table
      .columns="${args.columns}"
      .data="${args.data}"
      paginated
      page-size="${args.pageSize}"
    ></heph-table>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div>
        <p>Small</p>
        <heph-table .columns="${columns.slice(0, 2)}" .data="${data.slice(0, 2)}" size="sm"></heph-table>
      </div>
      <div>
        <p>Medium</p>
        <heph-table .columns="${columns.slice(0, 2)}" .data="${data.slice(0, 2)}" size="md"></heph-table>
      </div>
      <div>
        <p>Large</p>
        <heph-table .columns="${columns.slice(0, 2)}" .data="${data.slice(0, 2)}" size="lg"></heph-table>
      </div>
    </div>
  `,
};

export const EmptyState: Story = {
  render: () => html`
    <heph-table .columns="${columns}" .data="${[]}"></heph-table>
  `,
};

export const AllFeatures: Story = {
  render: () => html`
    <heph-table
      .columns="${columns}"
      .data="${data}"
      selectable
      sortable
    ></heph-table>
  `,
};
# Component Library Documentation

## Overview

This document provides detailed documentation for all components in the Heph UI library, including usage patterns, APIs, and best practices.

---

## Component Categories

1. **Form Components** - User input elements
2. **Display Components** - Data presentation
3. **Feedback Components** - User notifications
4. **Layout Components** - Page structure
5. **Navigation Components** - User navigation
6. **Data Components** - Data manipulation

---

## Component List

### Form Components

| Component | Status | Description |
|-----------|--------|-------------|
| `heph-button` | Stable | Primary action trigger |
| `heph-input` | Stable | Text input field |
| `heph-select` | Stable | Dropdown selection |
| `heph-checkbox` | Stable | Boolean checkbox |
| `heph-radio` | Stable | Radio button group |
| `heph-toggle` | Stable | On/off switch |
| `heph-textarea` | Stable | Multi-line text input |
| `heph-file-upload` | Beta | File input with drag-drop |
| `heph-date-picker` | Beta | Date selection |
| `heph-time-picker` | Beta | Time selection |
| `heph-color-picker` | Alpha | Color selection |
| `heph-slider` | Beta | Range slider |
| `heph-switch` | Stable | Toggle switch |

### Display Components

| Component | Status | Description |
|-----------|--------|-------------|
| `heph-card` | Stable | Container card |
| `heph-badge` | Stable | Status indicator |
| `heph-avatar` | Stable | User avatar |
| `heph-image` | Stable | Image with lazy loading |
| `heph-table` | Stable | Data table |
| `heph-list` | Stable | List container |
| `heph-code` | Stable | Code block |
| `heph-divider` | Stable | Horizontal divider |
| `heph-skeleton` | Stable | Loading placeholder |
| `heph-tooltip` | Stable | Hover information |
| `heph-popover` | Beta | Contextual popup |

### Feedback Components

| Component | Status | Description |
|-----------|--------|-------------|
| `heph-alert` | Stable | Inline notification |
| `heph-toast` | Stable | Notification popup |
| `heph-modal` | Stable | Dialog overlay |
| `heph-dialog` | Stable | Modal dialog |
| `heph-progress` | Stable | Progress indicator |
| `heph-spinner` | Stable | Loading spinner |
| `heph-skeleton` | Stable | Loading placeholder |
| `heph-empty-state` | Stable | Empty content |

### Layout Components

| Component | Status | Description |
|-----------|--------|-------------|
| `heph-container` | Stable | Centered container |
| `heph-stack` | Stable | Vertical/horizontal stack |
| `heph-flex` | Stable | Flexbox container |
| `heph-grid` | Stable | Grid layout |
| `heph-box` | Stable | Generic box |
| `heph-aside` | Stable | Sidebar container |
| `heph-section` | Stable | Section container |

### Navigation Components

| Component | Status | Description |
|-----------|--------|-------------|
| `heph-tabs` | Stable | Tab navigation |
| `heph-menu` | Stable | Vertical menu |
| `heph-breadcrumb` | Stable | Breadcrumb trail |
| `heph-pagination` | Stable | Page navigation |
| `heph-stepper` | Beta | Step indicator |
| `heph-nav` | Stable | Navigation list |

### Data Components

| Component | Status | Description |
|-----------|--------|-------------|
| `heph-data-grid` | Alpha | Advanced data grid |
| `heph-tree` | Beta | Tree structure |
| `heph-paginated-list` | Beta | Paginated data list |

---

## Form Components

### heph-button

Primary action trigger component.

```html
<heph-button variant="primary" size="md">
  Click me
</heph-button>
```

**Properties**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'primary'` | Button style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button size |
| `disabled` | `boolean` | `false` | Disabled state |
| `loading` | `boolean` | `false` | Loading state |
| `full-width` | `boolean` | `false` | Full width |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Button type |

**Events**

| Event | Detail | Description |
|-------|--------|-------------|
| `heph-click` | `{ originalEvent: MouseEvent }` | Click event |
| `heph-focus` | - | Focus event |
| `heph-blur` | - | Blur event |

**CSS Variables**

```css
--heph-button-padding-x
--heph-button-padding-y
--heph-button-font-size
--heph-button-font-weight
--heph-button-border-radius
--heph-button-transition
```

---

### heph-input

Text input field component.

```html
<heph-input 
  label="Email" 
  type="email" 
  placeholder="Enter email"
  error="Invalid email"
></heph-input>
```

**Properties**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `label` | `string` | - | Input label |
| `placeholder` | `string` | - | Placeholder text |
| `type` | `string` | `'text'` | Input type |
| `value` | `string` | - | Input value |
| `default-value` | `string` | - | Default value |
| `disabled` | `boolean` | `false` | Disabled state |
| `readonly` | `boolean` | `false` | Readonly state |
| `required` | `boolean` | `false` | Required field |
| `error` | `string` | - | Error message |
| `hint` | `string` | - | Hint text |

**Events**

| Event | Detail | Description |
|-------|--------|-------------|
| `heph-change` | `{ value: string, oldValue: string }` | Value change |
| `heph-input` | `{ value: string }` | On input |
| `heph-focus` | `{ relatedTarget: HTMLElement }` | Focus event |
| `heph-blur` | `{ relatedTarget: HTMLElement }` | Blur event |

---

### heph-select

Dropdown selection component.

```html
<heph-select 
  label="Country"
  placeholder="Select country"
  :options="[
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' }
  ]"
></heph-select>
```

**Properties**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `label` | `string` | - | Field label |
| `placeholder` | `string` | - | Placeholder |
| `value` | `string` | - | Selected value |
| `options` | `SelectOption[]` | `[]` | Options array |
| `disabled` | `boolean` | `false` | Disabled state |
| `multiple` | `boolean` | `false` | Multi-select |
| `searchable` | `boolean` | `false` | Search enabled |
| `error` | `string` | - | Error message |

**SelectOption Type**

```typescript
interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: string;
}
```

---

### heph-checkbox

Boolean checkbox component.

```html
<heph-checkbox 
  label="I agree to terms"
  checked.bind="agree"
></heph-checkbox>
```

**Properties**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `label` | `string` | - | Checkbox label |
| `checked` | `boolean` | `false` | Checked state |
| `indeterminate` | `boolean` | `false` | Indeterminate |
| `disabled` | `boolean` | `false` | Disabled state |
| `value` | `string` | - | Checkbox value |

---

### heph-radio-group

Radio button group component.

```html
<heph-radio-group label="Payment Method" value="card">
  <heph-radio value="card">Credit Card</heph-radio>
  <heph-radio value="paypal">PayPal</heph-radio>
</heph-radio-group>
```

---

### heph-toggle / heph-switch

Toggle switch component.

```html
<heph-toggle 
  label="Dark Mode" 
  .checked="${darkMode}"
  @heph-change="${(e) => darkMode = e.detail.value}"
></heph-toggle>
```

---

### heph-textarea

Multi-line text input.

```html
<heph-textarea
  label="Description"
  placeholder="Enter description"
  rows="4"
></heph-textarea>
```

---

### heph-file-upload

File upload with drag and drop.

```html
<heph-file-upload
  label="Upload File"
  accept=".pdf,.doc,.docx"
  max-size="10MB"
  multiple
></heph-file-upload>
```

---

### heph-date-picker

Date selection component.

```html
<heph-date-picker
  label="Start Date"
  min="2024-01-01"
  max="2024-12-31"
></heph-date-picker>
```

---

### heph-slider

Range slider component.

```html
<heph-slider
  label="Volume"
  min="0"
  max="100"
  step="1"
  value="50"
  show-value
></heph-slider>
```

---

## Display Components

### heph-card

Container card component.

```html
<heph-card padding="lg" elevation="md">
  <heph-card-header>
    <heph-card-title>Card Title</heph-card-title>
    <heph-card-subtitle>Subtitle</heph-card-subtitle>
  </heph-card-header>
  <heph-card-content>
    Card content here
  </heph-card-content>
  <heph-card-footer>
    <heph-button size="sm">Action</heph-button>
  </heph-card-footer>
</heph-card>
```

**Properties**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `padding` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Padding size |
| `elevation` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'sm'` | Shadow level |
| `bordered` | `boolean` | `false` | Show border |
| `hoverable` | `boolean` | `false` | Hover effect |

---

### heph-badge

Status indicator badge.

```html
<heph-badge variant="success">Active</heph-badge>
<heph-badge variant="warning">Pending</heph-badge>
<heph-badge variant="error">Failed</heph-badge>
<heph-badge variant="info">New</heph-badge>
```

**Variants**: `default`, `primary`, `secondary`, `success`, `warning`, `error`, `info`

**Sizes**: `sm`, `md`

---

### heph-avatar

User avatar component.

```html
<heph-avatar 
  src="/avatar.jpg" 
  alt="John Doe"
  size="lg"
>?</heph-avatar>

<heph-avatar size="lg">JD</heph-avatar>
```

**Properties**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `src` | `string` | - | Image source |
| `alt` | `string` | - | Alt text |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Avatar size |
| `shape` | `'circle' \| 'square' \| 'rounded'` | `'circle'` | Shape |

---

### heph-table

Data table component.

```html
<heph-table .data="${users}" striped hoverable>
  <heph-table-column field="name" label="Name" sortable></heph-table-column>
  <heph-table-column field="email" label="Email"></heph-table-column>
  <heph-table-column field="status" label="Status">
    <template #cell="row">
      <heph-badge variant="success">Active</heph-badge>
    </template>
  </heph-table-column>
</heph-table>
```

**Features**

- Sortable columns
- Filterable
- Selectable rows
- Custom cell templates
- Pagination
- Striped rows
- Row hover effects

---

### heph-code

Code block component.

```html
<heph-code language="typescript">
const greeting = 'Hello, World!';
console.log(greeting);
</heph-code>
```

---

### heph-tooltip

Hover information tooltip.

```html
<heph-button>
  Hover me
  <heph-tooltip slot="tooltip">
    This is helpful information
  </heph-tooltip>
</heph-button>
```

---

## Feedback Components

### heph-alert

Inline notification alert.

```html
<heph-alert variant="info" title="Info">
  This is an informational message
</heph-alert>

<heph-alert variant="success" title="Success" dismissible>
  Operation completed successfully
</heph-alert>
```

**Properties**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `variant` | `'info' \| 'success' \| 'warning' \| 'error'` | `'info'` | Alert type |
| `title` | `string` | - | Alert title |
| `dismissible` | `boolean` | `false` | Show close button |

---

### heph-toast

Notification toast popup.

```typescript
import { toast } from '@heph/ui';

toast.show({
  title: 'Saved',
  description: 'Your changes have been saved',
  variant: 'success',
  duration: 3000,
});

toast.error({
  title: 'Error',
  description: 'Failed to save changes',
});
```

**API**

```typescript
interface ToastOptions {
  title: string;
  description?: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
  duration?: number;
  position?: 'top-right' | 'top-center' | 'bottom-right' | 'bottom-center';
  action?: {
    label: string;
    onClick: () => void;
  };
}

// Methods
toast.show(options: ToastOptions): void;
toast.success(options: Omit<ToastOptions, 'variant'>): void;
toast.error(options: Omit<ToastOptions, 'variant'>): void;
toast.warning(options: Omit<ToastOptions, 'variant'>): void;
toast.dismiss(id?: string): void;
toast.clear(): void;
```

---

### heph-modal / heph-dialog

Modal dialog overlay.

```html
<heph-modal open>
  <heph-modal-header>
    <heph-modal-title>Confirm Action</heph-modal-title>
  </heph-modal-header>
  <heph-modal-body>
    <p>Are you sure you want to proceed?</p>
  </heph-modal-body>
  <heph-modal-footer>
    <heph-button variant="ghost" @click="${close}">Cancel</heph-button>
    <heph-button variant="primary" @click="${confirm}">Confirm</heph-button>
  </heph-modal-footer>
</heph-modal>
```

---

### heph-progress

Progress indicator bar.

```html
<heph-progress value="75" max="100" show-value></heph-progress>

<heph-progress indeterminate></heph-progress>
```

---

### heph-spinner

Loading spinner component.

```html
<heph-spinner size="md"></heph-spinner>

<heph-button loading>Loading...</heph-button>
```

---

### heph-skeleton

Loading placeholder.

```html
<heph-skeleton width="100%" height="20px"></heph-skeleton>

<heph-skeleton-avatar size="lg"></heph-skeleton-avatar>
<heph-skeleton-text lines="3"></heph-skeleton-text>
```

---

## Layout Components

### heph-container

Centered container.

```html
<heph-container size="lg">
  Content here
</heph-container>
```

**Sizes**: `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px), `full` (100%)

---

### heph-stack

Vertical stack layout.

```html
<heph-stack gap="md">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</heph-stack>
```

**Properties**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `gap` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Gap between items |
| `align` | `'start' \| 'center' \| 'end' \| 'stretch'` | - | Alignment |
| `justify` | `'start' \| 'center' \| 'end' \| 'between' \| 'around'` | - | Justification |
| `direction` | `'vertical' \| 'horizontal'` | `'vertical'` | Stack direction |

---

### heph-flex

Flexbox container.

```html
<heph-flex gap="md" wrap>
  <heph-flex-item grow>Item 1</heph-flex-item>
  <heph-flex-item grow>Item 2</heph-flex-item>
</heph-flex>
```

---

### heph-grid

Grid layout.

```html
<heph-grid columns="3" gap="md">
  <heph-grid-item col-span="2">2/3 width</heph-grid-item>
  <heph-grid-item>1/3 width</heph-grid-item>
</heph-grid>
```

---

## Navigation Components

### heph-tabs

Tab navigation.

```html
<heph-tabs value="tab1">
  <heph-tab value="tab1" label="Overview"></heph-tab>
  <heph-tab value="tab2" label="Details"></heph-tab>
  <heph-tab value="tab3" label="Settings"></heph-tab>
</heph-tabs>

<heph-tab-panel value="tab1">
  Tab 1 content
</heph-tab-panel>
<heph-tab-panel value="tab2">
  Tab 2 content
</heph-tab-panel>
```

---

### heph-menu

Vertical menu.

```html
<heph-menu>
  <heph-menu-item icon="home">Home</heph-menu-item>
  <heph-menu-item icon="settings">Settings</heph-menu-item>
  <heph-menu-separator></heph-menu-separator>
  <heph-menu-item icon="logout">Logout</heph-menu-item>
</heph-menu>
```

---

### heph-breadcrumb

Breadcrumb trail.

```html
<heph-breadcrumb>
  <heph-breadcrumb-item href="/">Home</heph-breadcrumb-item>
  <heph-breadcrumb-item href="/products">Products</heph-breadcrumb-item>
  <heph-breadcrumb-item>Current</heph-breadcrumb-item>
</heph-breadcrumb>
```

---

### heph-pagination

Page navigation.

```html
<heph-pagination
  .total="${100}"
  .page="${1}"
  .pageSize="${10}"
  .pageSizes="${[10, 25, 50, 100]}"
  @heph-change="${(e) => handlePageChange(e.detail)}"
></heph-pagination>
```

---

## Data Components

### heph-data-grid (Alpha)

Advanced data grid.

```typescript
const columns: DataGridColumn[] = [
  { key: 'id', label: 'ID', width: 80, sortable: true },
  { key: 'name', label: 'Name', width: 200, sortable: true, filterable: true },
  { key: 'email', label: 'Email', width: 250 },
  { key: 'status', label: 'Status', width: 120, render: (row) => 
    html`<heph-badge variant="${row.status === 'active' ? 'success' : 'warning'}">
      ${row.status}
    </heph-badge>`
  },
  { key: 'actions', label: 'Actions', width: 100, align: 'center' },
];

<heph-data-grid
  .columns="${columns}"
  .data="${data}"
  .sortable="${true}"
  .filterable="${true}"
  .selectable="${true}"
  .pagination="${true}"
  .pageSize="${25}"
  @heph-row-click="${(e) => handleRowClick(e.detail)}"
></heph-data-grid>
```

---

## Usage Patterns

### Vanilla JavaScript

```html
<script type="module">
  import '@heph/ui';
</script>

<heph-button variant="primary" onclick="handleClick()">
  Click me
</heph-button>
```

### React

```jsx
import { HephButton, HephInput } from '@heph/react';

export function MyForm() {
  const [value, setValue] = useState('');
  
  return (
    <form>
      <HephInput 
        label="Email"
        value={value}
        onChange={setValue}
      />
      <HephButton 
        variant="primary"
        onClick={() => console.log(value)}
      >
        Submit
      </HephButton>
    </form>
  );
}
```

### Vue

```vue
<script setup lang="ts">
import { HephButton, HephInput, HephSelect } from '@heph/vue';

const email = ref('');
const country = ref('');
</script>

<template>
  <HephInput 
    label="Email"
    v-model="email"
  />
  <HephSelect
    label="Country"
    :options="countries"
    v-model="country"
  />
  <HephButton 
    variant="primary"
    @click="submit"
  >
    Submit
  </HephButton>
</template>
```

---

## Accessibility

All components follow WCAG 2.1 AA guidelines:

- Keyboard navigation support
- Focus indicators
- ARIA labels
- Screen reader announcements
- Color contrast ratios
- Reduced motion support

```html
<!-- Example: Proper form label -->
<heph-input 
  id="email"
  label="Email address"
  aria-describedby="email-hint"
></heph-input>
<span id="email-hint" class="hint">
  We'll never share your email
</span>
```

---

## Customization

### CSS Variables

```css
:root {
  /* Override default colors */
  --heph-color-primary-500: #6366f1;
  --heph-color-primary-600: #4f46e5;
  
  /* Override spacing */
  --heph-spacing-4: 1.25rem;
  
  /* Override radius */
  --heph-radius-md: 0.5rem;
  
  /* Override fonts */
  --heph-font-family-sans: 'Inter', system-ui, sans-serif;
}
```

### Slots

```html
<heph-button>
  <span slot="prefix">+</span>
  Add Item
  <span slot="suffix">
    <heph-icon name="arrow-right"></heph-icon>
  </span>
</heph-button>
```

### Events

```typescript
const button = document.querySelector('heph-button');

button.addEventListener('heph-click', (e) => {
  console.log('Clicked:', e.detail.originalEvent);
});

button.addEventListener('heph-focus', () => {
  console.log('Focused');
});
```

---

## Component Dependencies

```
heph-button
heph-input
  └── heph-form-field
heph-select
  ├── heph-trigger
  ├── heph-menu
  │   └── heph-menu-item
  └── heph-popover
heph-tabs
  ├── heph-tab
  └── heph-tab-panel
heph-card
  ├── heph-card-header
  ├── heph-card-content
  └── heph-card-footer
heph-data-grid
  ├── heph-table
  └── heph-pagination
```

---

## Version History

| Component | v0.1.0 | v0.2.0 | v0.3.0 |
|-----------|--------|--------|--------|
| heph-button | Stable | - | - |
| heph-input | Stable | - | - |
| heph-select | Stable | - | - |
| heph-checkbox | Stable | - | - |
| heph-card | Stable | - | - |
| heph-table | Stable | - | - |
| heph-modal | Stable | - | - |
| heph-tabs | Stable | - | - |
| heph-tabs | Stable | - | - |
| heph-date-picker | Beta | - | - |
| heph-file-upload | Beta | - | - |
| heph-data-grid | Alpha | - | - |
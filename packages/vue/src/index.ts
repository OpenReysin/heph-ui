import { defineComponent } from 'vue';

export const HephButton = defineComponent({
  name: 'HephButton',
  setup() {
    return {};
  },
  props: {
    variant: { type: String, default: 'primary' },
    size: { type: String, default: 'md' },
    disabled: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    fullWidth: { type: Boolean, default: false },
    type: { type: String, default: 'button' },
  },
  template: '<button><slot></slot></button>',
});

export const HephInput = defineComponent({
  name: 'HephInput',
  props: {
    label: { type: String, default: '' },
    value: { type: String, default: '' },
    type: { type: String, default: 'text' },
    placeholder: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    error: { type: String, default: '' },
    hint: { type: String, default: '' },
    size: { type: String, default: 'md' },
  },
  template: '<div></div>',
});

export const HephCard = defineComponent({
  name: 'HephCard',
  props: {
    padding: { type: String, default: 'md' },
    elevation: { type: String, default: 'sm' },
    bordered: { type: Boolean, default: false },
    hoverable: { type: Boolean, default: false },
  },
  template: '<div><slot></slot></div>',
});
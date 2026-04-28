<script setup lang="ts">
import { ref } from 'vue'
import '@heph/ui/dist/index.css'
import { HephButton, HephInput, HephSelect, HephCheckbox, HephCard, HephAlert, HephBadge, HephSwitch, HephTextarea, HephSpinner, HephProgress, HephAvatar, HephModal } from '@heph/vue'

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
]

const inputValue = ref('')
const showModal = ref(false)
</script>

<template>
  <div style="padding: 2rem; max-width: 800px; margin: 0 auto;">
    <h1 style="margin-bottom: 2rem; font-size: 2rem; font-weight: bold;">
      Heph UI Vue Demo
    </h1>

    <!-- Buttons -->
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">Buttons</h2>
      <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
        <HephButton variant="primary">Primary</HephButton>
        <HephButton variant="secondary">Secondary</HephButton>
        <HephButton variant="outline">Outline</HephButton>
        <HephButton variant="ghost">Ghost</HephButton>
      </div>
    </section>

    <!-- Inputs -->
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">Inputs</h2>
      <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 400px;">
        <HephInput 
          label="Username" 
          placeholder="Enter username"
          v-model="inputValue"
        />
        <HephInput 
          label="Email" 
          type="email" 
          placeholder="you@example.com"
          hint="We'll never share your email"
        />
        <HephInput 
          label="Error Input" 
          error="This field has an error"
        />
      </div>
    </section>

    <!-- Select -->
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">Select</h2>
      <div style="max-width: 400px;">
        <HephSelect 
          label="Choose option"
          :options="options"
          placeholder="Select an option"
        />
      </div>
    </section>

    <!-- Checkbox & Switch -->
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">Checkbox & Switch</h2>
      <div style="display: flex; gap: 2rem; flex-wrap: wrap;">
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          <HephCheckbox label="I agree to the terms" />
          <HephCheckbox label="Checked" checked />
          <HephCheckbox label="Disabled" disabled />
        </div>
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          <HephSwitch label="Enable notifications" />
          <HephSwitch label="Dark mode" checked />
          <HephSwitch label="Disabled" disabled />
        </div>
      </div>
    </section>

    <!-- Textarea -->
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">Textarea</h2>
      <div style="max-width: 400px;">
        <HephTextarea 
          label="Message"
          placeholder="Enter your message"
          :rows="4"
        />
      </div>
    </section>

    <!-- Alerts -->
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">Alerts</h2>
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <HephAlert variant="info" title="Info">This is an informational message</HephAlert>
        <HephAlert variant="success" title="Success">Operation completed successfully</HephAlert>
        <HephAlert variant="warning" title="Warning">Please review this warning</HephAlert>
        <HephAlert variant="error" title="Error">Something went wrong</HephAlert>
      </div>
    </section>

    <!-- Badges -->
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">Badges</h2>
      <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
        <HephBadge>Default</HephBadge>
        <HephBadge variant="primary">Primary</HephBadge>
        <HephBadge variant="success">Success</HephBadge>
        <HephBadge variant="warning">Warning</HephBadge>
        <HephBadge variant="error">Error</HephBadge>
        <HephBadge variant="info">Info</HephBadge>
        <HephBadge dot variant="success">Online</HephBadge>
      </div>
    </section>

    <!-- Spinner & Progress -->
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">Spinner & Progress</h2>
      <div style="display: flex; gap: 2rem; align-items: center; flex-wrap: wrap;">
        <HephSpinner />
        <HephSpinner size="sm" />
        <HephSpinner size="lg" />
        <HephProgress :value="50" show-label />
        <HephProgress :value="75" variant="success" show-label />
      </div>
    </section>

    <!-- Avatar -->
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">Avatar</h2>
      <div style="display: flex; gap: 0.5rem; align-items: center;">
        <HephAvatar src="https://i.pravatar.cc/150?img=1" size="sm" />
        <HephAvatar src="https://i.pravatar.cc/150?img=2" size="md" />
        <HephAvatar src="https://i.pravatar.cc/150?img=3" size="lg" />
        <HephAvatar name="John Doe" />
      </div>
    </section>

    <!-- Card -->
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">Card</h2>
      <HephCard>
        <div style="font-weight: 600; margin-bottom: 0.5rem;">Card Title</div>
        <p>This is the card content. It can contain any elements.</p>
        <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
          <HephButton size="sm" variant="outline">Cancel</HephButton>
          <HephButton size="sm">Confirm</HephButton>
        </div>
      </HephCard>
    </section>

    <!-- Modal -->
    <section style="margin-bottom: 2rem;">
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">Modal</h2>
      <HephButton @click="showModal = true">Open Modal</HephButton>
      <HephModal :open="showModal" @close="showModal = false">
        <h2 style="margin: 0 0 1rem 0;">Modal Title</h2>
        <p>This is a modal dialog. You can put any content here.</p>
        <div style="display: flex; gap: 0.5rem; justify-content: flex-end; margin-top: 1rem;">
          <HephButton variant="outline" @click="showModal = false">Cancel</HephButton>
          <HephButton @click="showModal = false">Confirm</HephButton>
        </div>
      </HephModal>
    </section>
  </div>
</template>
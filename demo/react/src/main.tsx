import '@heph/ui/dist/index.css'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { HephButton, HephInput, HephSelect, HephCheckbox, HephCard, HephAlert, HephBadge, HephSwitch, HephTextarea, HephSpinner, HephProgress, HephAvatar, HephModal } from '@heph/react'

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
]

function App() {
  const [showModal, setShowModal] = React.useState(false)
  const [inputValue, setInputValue] = React.useState('')

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem', fontWeight: 'bold' }}>
        Heph UI React Demo
      </h1>

      {/* Buttons */}
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Buttons</h2>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <HephButton variant="primary">Primary</HephButton>
          <HephButton variant="secondary">Secondary</HephButton>
          <HephButton variant="outline">Outline</HephButton>
          <HephButton variant="ghost">Ghost</HephButton>
        </div>
      </section>

      {/* Inputs */}
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Inputs</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px' }}>
          <HephInput 
            label="Username" 
            placeholder="Enter username"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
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

      {/* Select */}
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Select</h2>
        <div style={{ maxWidth: '400px' }}>
          <HephSelect 
            label="Choose option"
            options={options}
            placeholder="Select an option"
          />
        </div>
      </section>

      {/* Checkbox & Switch */}
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Checkbox & Switch</h2>
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <HephCheckbox label="I agree to the terms" />
            <HephCheckbox label="Checked" checked />
            <HephCheckbox label="Disabled" disabled />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <HephSwitch label="Enable notifications" />
            <HephSwitch label="Dark mode" checked />
            <HephSwitch label="Disabled" disabled />
          </div>
        </div>
      </section>

      {/* Textarea */}
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Textarea</h2>
        <div style={{ maxWidth: '400px' }}>
          <HephTextarea 
            label="Message"
            placeholder="Enter your message"
            rows={4}
          />
        </div>
      </section>

      {/* Alerts */}
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Alerts</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <HephAlert variant="info" title="Info">This is an informational message</HephAlert>
          <HephAlert variant="success" title="Success">Operation completed successfully</HephAlert>
          <HephAlert variant="warning" title="Warning">Please review this warning</HephAlert>
          <HephAlert variant="error" title="Error">Something went wrong</HephAlert>
        </div>
      </section>

      {/* Badges */}
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Badges</h2>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <HephBadge>Default</HephBadge>
          <HephBadge variant="primary">Primary</HephBadge>
          <HephBadge variant="success">Success</HephBadge>
          <HephBadge variant="warning">Warning</HephBadge>
          <HephBadge variant="error">Error</HephBadge>
          <HephBadge variant="info">Info</HephBadge>
          <HephBadge dot variant="success">Online</HephBadge>
        </div>
      </section>

      {/* Spinner & Progress */}
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Spinner & Progress</h2>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <HephSpinner />
          <HephSpinner size="sm" />
          <HephSpinner size="lg" />
          <HephProgress value={50} showLabel />
          <HephProgress value={75} variant="success" showLabel />
        </div>
      </section>

      {/* Avatar */}
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Avatar</h2>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <HephAvatar src="https://i.pravatar.cc/150?img=1" size="sm" />
          <HephAvatar src="https://i.pravatar.cc/150?img=2" size="md" />
          <HephAvatar src="https://i.pravatar.cc/150?img=3" size="lg" />
          <HephAvatar name="John Doe" />
        </div>
      </section>

      {/* Card */}
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Card</h2>
        <HephCard>
          <div style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Card Title</div>
          <p>This is the card content. It can contain any elements.</p>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
            <HephButton size="sm" variant="outline">Cancel</HephButton>
            <HephButton size="sm">Confirm</HephButton>
          </div>
        </HephCard>
      </section>

      {/* Modal */}
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Modal</h2>
        <HephButton onClick={() => setShowModal(true)}>Open Modal</HephButton>
        <HephModal open={showModal} onClose={() => setShowModal(false)}>
          <h2 style={{ margin: '0 0 1rem 0' }}>Modal Title</h2>
          <p>This is a modal dialog. You can put any content here.</p>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <HephButton variant="outline" onClick={() => setShowModal(false)}>Cancel</HephButton>
            <HephButton onClick={() => setShowModal(false)}>Confirm</HephButton>
          </div>
        </HephModal>
      </section>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
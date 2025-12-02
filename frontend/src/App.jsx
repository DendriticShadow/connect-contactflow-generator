import { useState } from 'react'
import './App.css'
import InstanceSelector from './components/InstanceSelector'
import HoursOfOperationForm from './components/HoursOfOperationForm'
import QueueForm from './components/QueueForm'
import ContactFlowForm from './components/ContactFlowForm'
import ProgressTracker from './components/ProgressTracker'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    instanceId: '',
    hoursOfOperation: {
      name: '',
      timeZone: 'America/New_York',
      config: []
    },
    queue: {
      name: '',
      description: '',
      maxContacts: 10
    },
    contactFlow: {
      name: '',
      description: '',
      templateS3Uri: ''
    },
    claimPhoneNumber: true
  })

  const handleLogin = () => {
    // TODO: Implement Cognito authentication
    setIsAuthenticated(true)
  }

  const handleFormUpdate = (section, data) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data }
    }))
  }

  const handleSubmit = async () => {
    // TODO: Call API Gateway to start Step Functions execution
    console.log('Submitting form:', formData)
    alert('Form submission will be implemented with API Gateway integration')
  }

  if (!isAuthenticated) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h1>Amazon Connect Resource Automation</h1>
          <p>Automate the creation of Connect resources with a single click</p>
          <button onClick={handleLogin} className="login-button">
            Login with AWS Cognito
          </button>
          <p className="login-note">
            Note: Cognito authentication will be configured after infrastructure deployment
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Connect Resource Automation</h1>
        <button onClick={() => setIsAuthenticated(false)} className="logout-button">
          Logout
        </button>
      </header>

      <main className="app-main">
        <div className="form-container">
          <div className="form-section">
            <h2>Step 1: Select Connect Instance</h2>
            <InstanceSelector
              value={formData.instanceId}
              onChange={(instanceId) => handleFormUpdate('instance', { instanceId })}
            />
          </div>

          <div className="form-section">
            <h2>Step 2: Configure Hours of Operation</h2>
            <HoursOfOperationForm
              value={formData.hoursOfOperation}
              onChange={(data) => handleFormUpdate('hoursOfOperation', data)}
            />
          </div>

          <div className="form-section">
            <h2>Step 3: Configure Queue</h2>
            <QueueForm
              value={formData.queue}
              onChange={(data) => handleFormUpdate('queue', data)}
            />
          </div>

          <div className="form-section">
            <h2>Step 4: Configure Contact Flow</h2>
            <ContactFlowForm
              value={formData.contactFlow}
              onChange={(data) => handleFormUpdate('contactFlow', data)}
            />
          </div>

          <div className="form-section">
            <h2>Step 5: Phone Number Options</h2>
            <div className="phone-options">
              <label>
                <input
                  type="checkbox"
                  checked={formData.claimPhoneNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, claimPhoneNumber: e.target.checked }))}
                />
                Claim a toll-free phone number and assign to contact flow
              </label>
              <p className="form-help">
                If phone number claiming fails, other resources will still be created successfully.
              </p>
            </div>
          </div>

          <div className="form-actions">
            <button
              onClick={handleSubmit}
              className="submit-button"
              disabled={!formData.instanceId || !formData.hoursOfOperation.name || !formData.queue.name || !formData.contactFlow.name}
            >
              Create Resources
            </button>
          </div>
        </div>

        <aside className="progress-container">
          <ProgressTracker currentStep={currentStep} />
        </aside>
      </main>
    </div>
  )
}

export default App

import './ProgressTracker.css'

const STEPS = [
  { id: 1, name: 'Validate Input', status: 'pending' },
  { id: 2, name: 'Create Hours of Operation', status: 'pending' },
  { id: 3, name: 'Create Queue', status: 'pending' },
  { id: 4, name: 'Create Contact Flow', status: 'pending' },
  { id: 5, name: 'Claim Phone Number', status: 'pending' },
  { id: 6, name: 'Associate Phone to Flow', status: 'pending' },
  { id: 7, name: 'Complete', status: 'pending' }
]

function ProgressTracker({ currentStep, executionStatus }) {
  return (
    <div className="progress-tracker">
      <h3>Execution Progress</h3>
      <div className="progress-steps">
        {STEPS.map(step => (
          <div
            key={step.id}
            className={`progress-step ${step.id === currentStep ? 'active' : ''} ${step.id < currentStep ? 'completed' : ''}`}
          >
            <div className="step-indicator">
              {step.id < currentStep ? (
                <span className="checkmark">✓</span>
              ) : (
                <span className="step-number">{step.id}</span>
              )}
            </div>
            <div className="step-label">{step.name}</div>
          </div>
        ))}
      </div>
      {executionStatus && (
        <div className="execution-status">
          <h4>Status: {executionStatus}</h4>
        </div>
      )}
      <div className="progress-info">
        <p>
          This panel will show real-time progress when you submit the form.
          Each step will be tracked as the Step Functions workflow executes.
        </p>
      </div>
    </div>
  )
}

export default ProgressTracker

import { useState, useEffect } from 'react'
import './InstanceSelector.css'

function InstanceSelector({ value, onChange }) {
  const [instances, setInstances] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // TODO: Fetch instances from API Gateway
    // For now, using mock data for local testing
    setLoading(true)
    setTimeout(() => {
      setInstances([
        { id: 'instance-1', name: 'Production Connect', alias: 'prod-connect' },
        { id: 'instance-2', name: 'Development Connect', alias: 'dev-connect' },
        { id: 'instance-3', name: 'Staging Connect', alias: 'staging-connect' }
      ])
      setLoading(false)
    }, 500)
  }, [])

  return (
    <div className="instance-selector">
      <label htmlFor="instance-select">Select Amazon Connect Instance:</label>
      {loading ? (
        <div className="loading">Loading instances...</div>
      ) : (
        <select
          id="instance-select"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="form-select"
        >
          <option value="">-- Select an instance --</option>
          {instances.map(instance => (
            <option key={instance.id} value={instance.id}>
              {instance.name} ({instance.alias})
            </option>
          ))}
        </select>
      )}
      <p className="form-help">
        Choose the Amazon Connect instance where resources will be created.
      </p>
    </div>
  )
}

export default InstanceSelector

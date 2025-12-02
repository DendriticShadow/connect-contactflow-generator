import './QueueForm.css'

function QueueForm({ value, onChange }) {
  const handleChange = (field, val) => {
    onChange({ [field]: val })
  }

  return (
    <div className="queue-form">
      <div className="form-group">
        <label htmlFor="queue-name">Queue Name:</label>
        <input
          id="queue-name"
          type="text"
          value={value.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="e.g., Sales Queue - East Region"
          className="form-input"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="queue-description">Description (Optional):</label>
        <textarea
          id="queue-description"
          value={value.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Brief description of this queue's purpose"
          className="form-textarea"
          rows="3"
        />
      </div>

      <div className="form-group">
        <label htmlFor="max-contacts">Max Contacts in Queue:</label>
        <input
          id="max-contacts"
          type="number"
          value={value.maxContacts}
          onChange={(e) => handleChange('maxContacts', parseInt(e.target.value))}
          min="1"
          max="100"
          className="form-input"
        />
        <p className="form-help-inline">
          Maximum number of contacts that can wait in this queue simultaneously.
        </p>
      </div>

      <p className="form-help">
        This queue will automatically use the Hours of Operation configured in Step 2.
      </p>
    </div>
  )
}

export default QueueForm

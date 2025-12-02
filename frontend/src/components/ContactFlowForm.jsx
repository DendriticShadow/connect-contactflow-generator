import './ContactFlowForm.css'

function ContactFlowForm({ value, onChange }) {
  const handleChange = (field, val) => {
    onChange({ [field]: val })
  }

  return (
    <div className="contact-flow-form">
      <div className="form-group">
        <label htmlFor="flow-name">Contact Flow Name:</label>
        <input
          id="flow-name"
          type="text"
          value={value.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="e.g., Sales IVR - East Region"
          className="form-input"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="flow-description">Description (Optional):</label>
        <textarea
          id="flow-description"
          value={value.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Brief description of this contact flow"
          className="form-textarea"
          rows="3"
        />
      </div>

      <div className="form-group">
        <label htmlFor="template-uri">Contact Flow Template S3 URI:</label>
        <input
          id="template-uri"
          type="text"
          value={value.templateS3Uri}
          onChange={(e) => handleChange('templateS3Uri', e.target.value)}
          placeholder="s3://bucket-name/templates/flow-template.json"
          className="form-input"
          required
        />
        <p className="form-help-inline">
          The S3 URI of the contact flow template JSON file. The template should contain a "Set Working Queue" block that will be updated with the queue created in Step 3.
        </p>
      </div>

      <div className="info-box">
        <h4>Template Requirements:</h4>
        <ul>
          <li>Must be a valid Amazon Connect contact flow JSON file</li>
          <li>Should contain at least one "Set Working Queue" block (Type: UpdateContactTargetQueue)</li>
          <li>The queue ARN will be automatically updated during creation</li>
        </ul>
      </div>
    </div>
  )
}

export default ContactFlowForm

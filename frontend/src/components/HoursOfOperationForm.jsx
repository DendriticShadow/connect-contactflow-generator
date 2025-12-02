import { useState } from 'react'
import TimePicker from './TimePicker'
import './HoursOfOperationForm.css'

const DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']

const TIMEZONES = [
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Phoenix',
  'Pacific/Honolulu',
  'America/Anchorage'
]

function HoursOfOperationForm({ value, onChange }) {
  const [selectedDays, setSelectedDays] = useState(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'])
  const [startTime, setStartTime] = useState({ hours: 9, minutes: 0 })
  const [endTime, setEndTime] = useState({ hours: 17, minutes: 0 })

  const handleNameChange = (e) => {
    onChange({ name: e.target.value })
  }

  const handleTimezoneChange = (e) => {
    onChange({ timeZone: e.target.value })
  }

  const handleDayToggle = (day) => {
    const newSelectedDays = selectedDays.includes(day)
      ? selectedDays.filter(d => d !== day)
      : [...selectedDays, day]
    setSelectedDays(newSelectedDays)
    updateConfig(newSelectedDays, startTime, endTime)
  }

  const handleTimeChange = (type, time) => {
    if (type === 'start') {
      setStartTime(time)
      updateConfig(selectedDays, time, endTime)
    } else {
      setEndTime(time)
      updateConfig(selectedDays, startTime, time)
    }
  }

  const updateConfig = (days, start, end) => {
    const config = days.map(day => ({
      Day: day,
      StartTime: { Hours: start.hours, Minutes: start.minutes },
      EndTime: { Hours: end.hours, Minutes: end.minutes }
    }))
    onChange({ config })
  }

  return (
    <div className="hours-of-operation-form">
      <div className="form-group">
        <label htmlFor="hoo-name">Hours of Operation Name:</label>
        <input
          id="hoo-name"
          type="text"
          value={value.name}
          onChange={handleNameChange}
          placeholder="e.g., Business Hours - Sales Team"
          className="form-input"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="timezone">Time Zone:</label>
        <select
          id="timezone"
          value={value.timeZone}
          onChange={handleTimezoneChange}
          className="form-select"
        >
          {TIMEZONES.map(tz => (
            <option key={tz} value={tz}>{tz}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Operating Days:</label>
        <div className="day-selector">
          {DAYS.map(day => (
            <label key={day} className="day-checkbox">
              <input
                type="checkbox"
                checked={selectedDays.includes(day)}
                onChange={() => handleDayToggle(day)}
              />
              <span>{day.substring(0, 3)}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-group time-range">
        <div className="time-picker-group">
          <label>Start Time:</label>
          <TimePicker
            value={startTime}
            onChange={(time) => handleTimeChange('start', time)}
          />
        </div>
        <div className="time-picker-group">
          <label>End Time:</label>
          <TimePicker
            value={endTime}
            onChange={(time) => handleTimeChange('end', time)}
          />
        </div>
      </div>

      <p className="form-help">
        Define when your contact center is open. These hours will be used for queue availability.
      </p>
    </div>
  )
}

export default HoursOfOperationForm

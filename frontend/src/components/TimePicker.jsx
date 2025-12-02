import './TimePicker.css'

function TimePicker({ value, onChange }) {
  const hours = Array.from({ length: 24 }, (_, i) => i)
  const minutes = [0, 15, 30, 45]

  const handleHourChange = (e) => {
    onChange({ ...value, hours: parseInt(e.target.value) })
  }

  const handleMinuteChange = (e) => {
    onChange({ ...value, minutes: parseInt(e.target.value) })
  }

  const formatTime = (hours, minutes) => {
    const period = hours >= 12 ? 'PM' : 'AM'
    const displayHours = hours % 12 || 12
    const displayMinutes = minutes.toString().padStart(2, '0')
    return `${displayHours}:${displayMinutes} ${period}`
  }

  return (
    <div className="time-picker">
      <select
        value={value.hours}
        onChange={handleHourChange}
        className="time-select"
      >
        {hours.map(h => (
          <option key={h} value={h}>
            {h.toString().padStart(2, '0')}
          </option>
        ))}
      </select>
      <span className="time-separator">:</span>
      <select
        value={value.minutes}
        onChange={handleMinuteChange}
        className="time-select"
      >
        {minutes.map(m => (
          <option key={m} value={m}>
            {m.toString().padStart(2, '0')}
          </option>
        ))}
      </select>
      <span className="time-display">
        {formatTime(value.hours, value.minutes)}
      </span>
    </div>
  )
}

export default TimePicker

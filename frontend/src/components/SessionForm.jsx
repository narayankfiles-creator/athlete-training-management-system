import { useState, useEffect } from 'react'
import { getAthletes, createSession } from '../services/api'
import './SessionForm.css'

function SessionForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    athlete_id: '',
    activity_type: '',
    date: '',
    duration: '',
    repetitions: '',
    score: '',
    notes: ''
  })
  const [athletes, setAthletes] = useState([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const activityTypes = ['running', 'gym', 'cricket nets', 'swimming', 'yoga', 'cycling', 'stretching']

  useEffect(() => {
    fetchAthletes()
  }, [])

  const fetchAthletes = async () => {
    try {
      const response = await getAthletes(1, 100)
      setAthletes(response.data.athletes || [])
    } catch (err) {
      console.error('Failed to load athletes', err)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!formData.athlete_id || !formData.activity_type || !formData.date || !formData.duration) {
      setError('Required fields: Athlete, Activity, Date, Duration')
      return
    }

    try {
      setLoading(true)
      await createSession({
        athlete_id: formData.athlete_id,
        activity_type: formData.activity_type,
        date: formData.date,
        duration: parseInt(formData.duration),
        repetitions: formData.repetitions ? parseInt(formData.repetitions) : 0,
        scores: formData.score ? [parseInt(formData.score)] : [],
        notes: formData.notes
      })
      setSuccess('Session logged successfully!')
      setFormData({
        athlete_id: '',
        activity_type: '',
        date: '',
        duration: '',
        repetitions: '',
        score: '',
        notes: ''
      })
      if (onSuccess) onSuccess()
    } catch (err) {
      const errorMsg = err.response?.data?.errors?.[0]?.msg || 
                       err.response?.data?.error || 
                       err.response?.data?.message ||
                       'Failed to log session'
      setError(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="session-form-container">
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Log Training Session</h5>
          
          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="athlete_id" className="form-label">Athlete</label>
              <select
                className="form-select"
                id="athlete_id"
                name="athlete_id"
                value={formData.athlete_id}
                onChange={handleChange}
              >
                <option value="">Select an athlete</option>
                {athletes.map(athlete => (
                  <option key={athlete._id} value={athlete._id}>{athlete.name}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="activity_type" className="form-label">Activity Type</label>
              <select
                className="form-select"
                id="activity_type"
                name="activity_type"
                value={formData.activity_type}
                onChange={handleChange}
              >
                <option value="">Select activity</option>
                {activityTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="date" className="form-label">Date</label>
              <input
                type="datetime-local"
                className="form-control"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                autoComplete="off"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="duration" className="form-label">Duration (minutes)</label>
              <input
                type="number"
                className="form-control"
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                min="1"
                autoComplete="off"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="repetitions" className="form-label">Repetitions</label>
              <input
                type="number"
                className="form-control"
                id="repetitions"
                name="repetitions"
                value={formData.repetitions}
                onChange={handleChange}
                min="0"
                autoComplete="off"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="score" className="form-label">Score (1-100)</label>
              <input
                type="number"
                className="form-control"
                id="score"
                name="score"
                value={formData.score}
                onChange={handleChange}
                min="1"
                max="100"
                autoComplete="off"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="notes" className="form-label">Notes</label>
              <textarea
                className="form-control"
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="3"
                autoComplete="off"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? 'Logging...' : 'Log Session'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default SessionForm

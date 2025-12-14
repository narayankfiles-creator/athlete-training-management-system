import { useState } from 'react'
import { createAthlete } from '../services/api'
import './AthleteForm.css'

function AthleteForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    sport: '',
    age: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const sports = ['Running', 'Swimming', 'Cycling', 'Basketball', 'Football', 'Tennis', 'Weightlifting']

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!formData.name || !formData.email || !formData.sport || !formData.age) {
      setError('All fields are required')
      return
    }

    try {
      setLoading(true)
      await createAthlete(formData)
      setSuccess('Athlete registered successfully!')
      setFormData({ name: '', email: '', sport: '', age: '' })
      if (onSuccess) onSuccess()
    } catch (err) {
      const errorMsg = err.response?.data?.errors?.[0]?.msg || 
                       err.response?.data?.error || 
                       err.response?.data?.message ||
                       'Failed to register athlete'
      setError(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="athlete-form-container">
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Register New Athlete</h5>
          
          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full name"
                autoComplete="name"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="athlete@example.com"
                autoComplete="email"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="sport" className="form-label">Sport</label>
              <select
                className="form-select"
                id="sport"
                name="sport"
                value={formData.sport}
                onChange={handleChange}
              >
                <option value="">Select a sport</option>
                {sports.map(sport => (
                  <option key={sport} value={sport}>{sport}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="age" className="form-label">Age</label>
              <input
                type="number"
                className="form-control"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="18"
                min="1"
                max="120"
                autoComplete="age"
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? 'Registering...' : 'Register Athlete'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AthleteForm

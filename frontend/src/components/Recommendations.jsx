import { useState, useEffect } from 'react'
import axios from 'axios'

function Recommendations() {
  const [athletes, setAthletes] = useState([])
  const [selectedAthlete, setSelectedAthlete] = useState('')
  const [recommendations, setRecommendations] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchAthletes()
  }, [])

  const fetchAthletes = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/athletes', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      })
      setAthletes(response.data.data || [])
    } catch (err) {
      setError('Failed to fetch athletes')
    }
  }

  const fetchRecommendations = async (athleteId) => {
    if (!athleteId) {
      setRecommendations(null)
      return
    }

    try {
      setLoading(true)
      setError('')
      const response = await axios.get(`http://localhost:5000/api/recommendations/${athleteId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      })
      setRecommendations(response.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch recommendations')
      setRecommendations(null)
    } finally {
      setLoading(false)
    }
  }

  const handleAthleteChange = (e) => {
    const athleteId = e.target.value
    setSelectedAthlete(athleteId)
    fetchRecommendations(athleteId)
  }

  const getPriorityBadge = (priority) => {
    const colors = {
      high: 'danger',
      medium: 'warning',
      low: 'info'
    }
    return colors[priority] || 'secondary'
  }

  return (
    <div className="recommendations-container">
      <div className="card">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">💡 Training Recommendations</h4>
        </div>
        <div className="card-body">
          {/* Athlete Selector */}
          <div className="mb-4">
            <label htmlFor="athlete-select" className="form-label fw-bold">
              Select Athlete
            </label>
            <select
              id="athlete-select"
              className="form-select"
              value={selectedAthlete}
              onChange={handleAthleteChange}
            >
              <option value="">-- Choose an athlete --</option>
              {athletes.map(athlete => (
                <option key={athlete._id} value={athlete._id}>
                  {athlete.name} ({athlete.sport})
                </option>
              ))}
            </select>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          {loading && (
            <div className="text-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          )}

          {recommendations && (
            <div className="recommendations-content">
              {/* Activity Summary */}
              {recommendations.activitySummary && (
                <div className="mb-4">
                  <h5 className="text-secondary mb-3">📊 Training Summary (Last 30 Days)</h5>
                  <div className="row">
                    <div className="col-md-6">
                      <p className="mb-2">
                        <strong>Total Sessions:</strong> {recommendations.totalSessions}
                      </p>
                    </div>
                  </div>
                  <div className="activity-breakdown">
                    {Object.entries(recommendations.activitySummary).map(([activity, count]) => (
                      <div key={activity} className="d-flex justify-content-between align-items-center mb-2">
                        <span className="text-capitalize">{activity}</span>
                        <span className="badge bg-secondary">{count} sessions</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommendations */}
              <div className="recommendations-list">
                <h5 className="text-secondary mb-3">✨ Personalized Recommendations</h5>
                {recommendations.recommendations && recommendations.recommendations.length > 0 ? (
                  recommendations.recommendations.map((rec, index) => (
                    <div key={index} className="card mb-3 recommendation-card">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <h6 className="card-title mb-0">{rec.basedOn}</h6>
                          {rec.priority && (
                            <span className={`badge bg-${getPriorityBadge(rec.priority)}`}>
                              {rec.priority.charAt(0).toUpperCase() + rec.priority.slice(1)} Priority
                            </span>
                          )}
                        </div>
                        <p className="card-text text-muted small mb-2">{rec.reason}</p>
                        {rec.suggestedActivities && rec.suggestedActivities.length > 0 && (
                          <div>
                            <p className="mb-2">
                              <strong>Suggested Activities:</strong>
                            </p>
                            <div className="suggested-activities">
                              {rec.suggestedActivities.map((activity, idx) => (
                                <span key={idx} className="badge bg-light text-dark me-2 mb-2">
                                  {activity.charAt(0).toUpperCase() + activity.slice(1)}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        {rec.frequency && (
                          <small className="text-muted d-block mt-2">
                            Frequency: {rec.frequency} sessions in the last 30 days
                          </small>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="alert alert-info">
                    <p className="mb-0">
                      {recommendations.message || 'No specific recommendations at this time.'}
                    </p>
                  </div>
                )}
              </div>

              {/* Tips Section */}
              <div className="mt-4 p-3 bg-light rounded">
                <h6 className="text-secondary mb-2">💪 Training Tips</h6>
                <ul className="mb-0 ps-3">
                  <li>Vary your training to prevent overuse injuries</li>
                  <li>Include flexibility and recovery exercises in your routine</li>
                  <li>Build up gradually to avoid burnout</li>
                  <li>Track your sessions to get better recommendations</li>
                </ul>
              </div>
            </div>
          )}

          {!selectedAthlete && !loading && (
            <div className="alert alert-secondary text-center py-5">
              <p className="mb-0">Select an athlete to view personalized recommendations</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Recommendations

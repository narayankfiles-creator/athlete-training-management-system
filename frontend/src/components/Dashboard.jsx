import { useState, useEffect } from 'react'
import { getSystemOverview } from '../services/api'
import './Dashboard.css'

function Dashboard() {
  const [stats, setStats] = useState({
    totalAthletes: 0,
    totalSessions: 0,
    totalTrainingTime: 0,
    avgSessionsPerAthlete: 0,
    activityDistribution: {}
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      const response = await getSystemOverview()
      setStats(response.data)
      setError('')
    } catch (err) {
      setError('Failed to load dashboard statistics')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="alert alert-info">Loading dashboard...</div>
  if (error) return <div className="alert alert-danger">{error}</div>

  // Find top activity
  const topActivity = Object.entries(stats.activityDistribution || {}).length > 0
    ? Object.entries(stats.activityDistribution).reduce((a, b) => a[1] > b[1] ? a : b)[0]
    : 'N/A'

  return (
    <div className="dashboard-container">
      <div className="row">
        <div className="col-md-3 mb-3">
          <div className="dashboard-card">
            <h5>Total Athletes</h5>
            <p className="dashboard-value">{stats.totalAthletes || 0}</p>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="dashboard-card">
            <h5>Total Sessions</h5>
            <p className="dashboard-value">{stats.totalSessions || 0}</p>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="dashboard-card">
            <h5>Top Activity</h5>
            <p className="dashboard-value">{topActivity}</p>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="dashboard-card">
            <h5>Avg Sessions/Athlete</h5>
            <p className="dashboard-value">{stats.avgSessionsPerAthlete || 0}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

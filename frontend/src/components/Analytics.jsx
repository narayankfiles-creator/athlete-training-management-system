import { useState, useEffect } from 'react'
import { Line, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import { getAthletes, getWeeklyAnalytics, getMonthlyAnalytics, getProgressAnalytics, getRecommendations } from '../services/api'
import './Analytics.css'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
)

function Analytics() {
  const [athletes, setAthletes] = useState([])
  const [selectedAthlete, setSelectedAthlete] = useState('')
  const [activeTab, setActiveTab] = useState('weekly')
  const [analyticsData, setAnalyticsData] = useState(null)
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchAthletes()
  }, [])

  useEffect(() => {
    if (selectedAthlete) {
      fetchAnalytics()
    }
  }, [selectedAthlete, activeTab])

  const fetchAthletes = async () => {
    try {
      const response = await getAthletes(1, 100)
      setAthletes(response.data.athletes || [])
    } catch (err) {
      console.error('Failed to load athletes', err)
    }
  }

  const fetchAnalytics = async () => {
    if (!selectedAthlete) return

    try {
      setLoading(true)
      setError('')

      if (activeTab === 'weekly') {
        const response = await getWeeklyAnalytics(selectedAthlete)
        setAnalyticsData(response.data)
      } else if (activeTab === 'monthly') {
        const response = await getMonthlyAnalytics(selectedAthlete)
        setAnalyticsData(response.data)
      } else if (activeTab === 'progress') {
        const response = await getProgressAnalytics(selectedAthlete)
        setAnalyticsData(response.data)
      } else if (activeTab === 'recommendations') {
        const response = await getRecommendations(selectedAthlete)
        setRecommendations(response.data.recommendations || [])
      }
    } catch (err) {
      setError('Failed to load analytics')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const renderChart = () => {
    if (!analyticsData) return null

    let labels = []
    let durations = []
    let scores = []

    if (activeTab === 'weekly' || activeTab === 'monthly') {
      // For weekly/monthly, organize by date
      const sessions = analyticsData.sessions || []
      const grouped = {}
      
      sessions.forEach(session => {
        const date = new Date(session.date).toLocaleDateString()
        if (!grouped[date]) grouped[date] = { duration: 0, scores: [] }
        grouped[date].duration += session.duration || 0
        if (session.scores && session.scores.length > 0) {
          grouped[date].scores.push(...session.scores)
        }
      })

      labels = Object.keys(grouped)
      durations = Object.values(grouped).map(g => g.duration)
      scores = Object.values(grouped).map(g => g.scores.length > 0 ? Math.round(g.scores.reduce((a, b) => a + b) / g.scores.length) : 0)
    } else if (activeTab === 'progress') {
      // For progress, use period stats
      const stats = analyticsData.periodStats || []
      labels = stats.map(s => s.name.split('(')[0].trim())
      durations = stats.map(s => s.totalTime || 0)
      scores = stats.map(s => s.avgSessionDuration || 0)
    }

    const chartData = {
      labels,
      datasets: [
        {
          label: 'Duration (minutes)',
          data: durations,
          borderColor: 'rgb(75, 192, 192)',
          backgroundColor: 'rgba(75, 192, 192, 0.5)',
          tension: 0.4
        },
        {
          label: 'Average Score',
          data: scores,
          borderColor: 'rgb(255, 99, 132)',
          backgroundColor: 'rgba(255, 99, 132, 0.5)',
          tension: 0.4
        }
      ]
    }

    const options = {
      responsive: true,
      plugins: {
        legend: { position: 'top' },
        title: { display: true, text: `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Analytics` }
      }
    }

    return activeTab === 'progress' ? 
      <Bar data={chartData} options={options} /> : 
      <Line data={chartData} options={options} />
  }

  return (
    <div className="analytics-container">
      <div className="mb-3">
        <label htmlFor="athlete_select" className="form-label">Select Athlete</label>
        <select
          className="form-select"
          id="athlete_select"
          value={selectedAthlete}
          onChange={(e) => setSelectedAthlete(e.target.value)}
        >
          <option value="">Choose an athlete</option>
          {athletes.map(athlete => (
            <option key={athlete._id} value={athlete._id}>{athlete.name}</option>
          ))}
        </select>
      </div>

      {selectedAthlete && (
        <>
          <ul className="nav nav-tabs mb-3" role="tablist">
            {['weekly', 'monthly', 'progress', 'recommendations'].map(tab => (
              <li className="nav-item" key={tab}>
                <button 
                  className={`nav-link ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              </li>
            ))}
          </ul>

          {error && <div className="alert alert-danger">{error}</div>}
          {loading && <div className="alert alert-info">Loading analytics...</div>}

          {activeTab === 'recommendations' && !loading && (
            <div className="recommendations-list">
              {recommendations.length === 0 ? (
                <div className="alert alert-info">No recommendations available.</div>
              ) : (
                recommendations.map((rec, idx) => (
                  <div key={idx} className="card mb-2">
                    <div className="card-body">
                      <h6 className="card-title">{rec.basedOn || 'Recommendation'}</h6>
                      <p className="card-text text-muted">{rec.reason}</p>
                      {rec.suggestedActivities && rec.suggestedActivities.length > 0 && (
                        <p className="card-text"><small className="text-secondary">Suggested: {rec.suggestedActivities.join(', ')}</small></p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab !== 'recommendations' && !loading && analyticsData && (
            <div className="chart-container">
              {renderChart()}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Analytics

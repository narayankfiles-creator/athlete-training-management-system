import React, { useState, useEffect } from 'react';
import { analyticsAPI, recommendationAPI } from '../services/api';
import { Pie, Bar, Line } from 'react-chartjs-2';
import Chart from 'chart.js/auto';
import '../styles/Analytics.css';

function Analytics({ athleteId }) {
  const [weeklyData, setWeeklyData] = useState(null);
  const [monthlyData, setMonthlyData] = useState(null);
  const [progressData, setProgressData] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('weekly');

  useEffect(() => {
    fetchAnalytics();
  }, [athleteId]);

  const fetchAnalytics = async () => {
    if (!athleteId) return;
    
    setLoading(true);
    setError('');
    
    try {
      const [weekly, monthly, progress, recs] = await Promise.all([
        analyticsAPI.getWeekly(athleteId),
        analyticsAPI.getMonthly(athleteId),
        analyticsAPI.getProgress(athleteId),
        recommendationAPI.getForAthlete(athleteId)
      ]);

      setWeeklyData(weekly.data);
      setMonthlyData(monthly.data);
      setProgressData(progress.data);
      setRecommendations(recs.data);
    } catch (err) {
      setError('Error fetching analytics');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!athleteId) return <div className="alert alert-info">Select an athlete to view analytics</div>;
  if (loading) return <div className="alert alert-info">Loading analytics...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  const getPieChartData = (data) => {
    if (!data || !data.activityBreakdown) return null;
    
    const labels = Object.keys(data.activityBreakdown);
    const datasets = [{
      data: Object.values(data.activityBreakdown),
      backgroundColor: [
        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384'
      ]
    }];
    
    return { labels, datasets };
  };

  const getProgressChartData = () => {
    if (!progressData) return null;
    
    const labels = progressData.periodStats.map(p => p.name);
    const datasets = [{
      label: 'Total Training Time (minutes)',
      data: progressData.periodStats.map(p => p.totalTime),
      borderColor: 'rgb(75, 192, 192)',
      backgroundColor: 'rgba(75, 192, 192, 0.1)',
      tension: 0.1
    }, {
      label: 'Session Count',
      data: progressData.periodStats.map(p => p.sessionCount),
      borderColor: 'rgb(255, 99, 132)',
      backgroundColor: 'rgba(255, 99, 132, 0.1)',
      tension: 0.1
    }];
    
    return { labels, datasets };
  };

  return (
    <div className="analytics">
      <h3>Performance Analytics</h3>
      
      <ul className="nav nav-tabs mb-3">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'weekly' ? 'active' : ''}`}
            onClick={() => setActiveTab('weekly')}
          >
            Weekly
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'monthly' ? 'active' : ''}`}
            onClick={() => setActiveTab('monthly')}
          >
            Monthly
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'progress' ? 'active' : ''}`}
            onClick={() => setActiveTab('progress')}
          >
            Progress
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'recommendations' ? 'active' : ''}`}
            onClick={() => setActiveTab('recommendations')}
          >
            Recommendations
          </button>
        </li>
      </ul>

      <div className="tab-content">
        {activeTab === 'weekly' && weeklyData && (
          <div className="analytics-tab">
            <div className="stats-summary">
              <div className="stat-card">
                <h5>Total Training Time</h5>
                <p className="stat-value">{weeklyData.totalTrainingTime} min</p>
              </div>
              <div className="stat-card">
                <h5>Total Sessions</h5>
                <p className="stat-value">{weeklyData.totalSessions}</p>
              </div>
              <div className="stat-card">
                <h5>Most Frequent Activity</h5>
                <p className="stat-value">{weeklyData.mostFrequentActivity || 'N/A'}</p>
              </div>
            </div>
            
            {Object.keys(weeklyData.activityBreakdown).length > 0 && (
              <div className="chart-container">
                <h5>Activity Distribution</h5>
                <Pie data={getPieChartData(weeklyData)} />
              </div>
            )}
          </div>
        )}

        {activeTab === 'monthly' && monthlyData && (
          <div className="analytics-tab">
            <div className="stats-summary">
              <div className="stat-card">
                <h5>Total Training Time</h5>
                <p className="stat-value">{monthlyData.totalTrainingTime} min</p>
              </div>
              <div className="stat-card">
                <h5>Total Sessions</h5>
                <p className="stat-value">{monthlyData.totalSessions}</p>
              </div>
              <div className="stat-card">
                <h5>Average Session Duration</h5>
                <p className="stat-value">{monthlyData.averageSessionDuration} min</p>
              </div>
            </div>
            
            {Object.keys(monthlyData.activityBreakdown).length > 0 && (
              <div className="chart-container">
                <h5>Activity Distribution</h5>
                <Pie data={getPieChartData(monthlyData)} />
              </div>
            )}
          </div>
        )}

        {activeTab === 'progress' && progressData && (
          <div className="analytics-tab">
            {getProgressChartData() && (
              <div className="chart-container">
                <h5>3-Month Progress Comparison</h5>
                <Line data={getProgressChartData()} />
              </div>
            )}
            
            <div className="progress-table mt-4">
              <table className="table">
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Total Time</th>
                    <th>Sessions</th>
                    <th>Avg Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {progressData.periodStats.map((stat, idx) => (
                    <tr key={idx}>
                      <td>{stat.name}</td>
                      <td>{stat.totalTime} min</td>
                      <td>{stat.sessionCount}</td>
                      <td>{stat.avgSessionDuration} min</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'recommendations' && recommendations && (
          <div className="analytics-tab">
            {recommendations.recommendations && recommendations.recommendations.length > 0 ? (
              <div className="recommendations">
                {recommendations.recommendations.map((rec, idx) => (
                  <div key={idx} className="recommendation-card">
                    <div className="rec-header">
                      <h5>Based on: {rec.basedOn}</h5>
                      <span className={`badge bg-${rec.priority === 'high' ? 'danger' : rec.priority === 'medium' ? 'warning' : 'info'}`}>
                        {rec.priority?.toUpperCase() || 'INFO'}
                      </span>
                    </div>
                    <p><strong>Reason:</strong> {rec.reason}</p>
                    {rec.frequency && <p><strong>Frequency:</strong> {rec.frequency} sessions</p>}
                    {rec.suggestedActivities && rec.suggestedActivities.length > 0 && (
                      <p><strong>Suggested Activities:</strong> {rec.suggestedActivities.join(', ')}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="alert alert-info">{recommendations.message}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Analytics;

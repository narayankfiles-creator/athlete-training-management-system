import React, { useState, useEffect } from 'react';
import { analyticsAPI } from '../services/api';
import '../styles/Dashboard.css';

function Dashboard() {
  const [systemStats, setSystemStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSystemStats();
  }, []);

  const fetchSystemStats = async () => {
    try {
      const response = await analyticsAPI.getSystemOverview();
      setSystemStats(response.data);
    } catch (err) {
      setError('Error fetching system stats');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="alert alert-info">Loading dashboard...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="dashboard">
      <h2>System Overview</h2>
      
      {systemStats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h5>Total Athletes</h5>
            <p className="stat-value">{systemStats.totalAthletes}</p>
          </div>
          <div className="stat-card">
            <h5>Total Training Sessions</h5>
            <p className="stat-value">{systemStats.totalSessions}</p>
          </div>
          <div className="stat-card">
            <h5>Total Training Hours</h5>
            <p className="stat-value">{Math.round(systemStats.totalTrainingTime / 60)}</p>
          </div>
          <div className="stat-card">
            <h5>Avg Sessions/Athlete</h5>
            <p className="stat-value">{systemStats.avgSessionsPerAthlete}</p>
          </div>

          <div className="activity-distribution">
            <h5>Activity Distribution</h5>
            <ul className="activity-list">
              {Object.entries(systemStats.activityDistribution).map(([activity, count]) => (
                <li key={activity}>
                  <span>{activity}</span>
                  <span className="badge bg-primary">{count}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;

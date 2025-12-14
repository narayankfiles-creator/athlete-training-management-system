import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/App.css';
import AthleteForm from './components/AthleteForm';
import AthleteList from './components/AthleteList';
import SessionForm from './components/SessionForm';
import SessionHistory from './components/SessionHistory';
import Analytics from './components/Analytics';
import Dashboard from './components/Dashboard';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedAthlete, setSelectedAthlete] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleAthleteSelect = (athleteId) => {
    setSelectedAthlete(athleteId);
    setActiveTab('athlete-detail');
  };

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container-fluid">
          <span className="navbar-brand">🏆 Athlete Training Management</span>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
                  onClick={() => setActiveTab('dashboard')}
                  style={{ background: 'none', border: 'none' }}
                >
                  Dashboard
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === 'register' ? 'active' : ''}`}
                  onClick={() => setActiveTab('register')}
                  style={{ background: 'none', border: 'none' }}
                >
                  Register Athlete
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === 'athletes' ? 'active' : ''}`}
                  onClick={() => setActiveTab('athletes')}
                  style={{ background: 'none', border: 'none' }}
                >
                  Athletes
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === 'log-session' ? 'active' : ''}`}
                  onClick={() => setActiveTab('log-session')}
                  style={{ background: 'none', border: 'none' }}
                >
                  Log Session
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && <Dashboard key={refreshKey} />}

        {/* Register Athlete Tab */}
        {activeTab === 'register' && (
          <div className="row">
            <div className="col-md-12">
              <AthleteForm
                key={refreshKey}
                onSuccess={() => {
                  handleRefresh();
                  alert('Athlete registered successfully!');
                }}
              />
            </div>
          </div>
        )}

        {/* Athletes Tab */}
        {activeTab === 'athletes' && (
          <div className="row">
            <div className="col-lg-8">
              <AthleteList
                key={refreshKey}
                onSelectAthlete={handleAthleteSelect}
              />
            </div>
            <div className="col-lg-4">
              {selectedAthlete && (
                <>
                  <SessionHistory athleteId={selectedAthlete} key={`${selectedAthlete}-${refreshKey}`} />
                  <Analytics athleteId={selectedAthlete} key={`${selectedAthlete}-analytics-${refreshKey}`} />
                </>
              )}
            </div>
          </div>
        )}

        {/* Log Session Tab */}
        {activeTab === 'log-session' && (
          <div className="row">
            <div className="col-md-8">
              <SessionForm
                key={refreshKey}
                onSuccess={() => {
                  handleRefresh();
                  alert('Training session logged successfully!');
                }}
              />
            </div>
          </div>
        )}

        {/* Athlete Detail Tab */}
        {activeTab === 'athlete-detail' && selectedAthlete && (
          <div className="row">
            <div className="col-lg-6">
              <SessionHistory athleteId={selectedAthlete} key={`${selectedAthlete}-${refreshKey}`} />
            </div>
            <div className="col-lg-6">
              <Analytics athleteId={selectedAthlete} key={`${selectedAthlete}-analytics-${refreshKey}`} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

import { useState, useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Dashboard from './components/Dashboard'
import AthleteForm from './components/AthleteForm'
import AthleteList from './components/AthleteList'
import SessionForm from './components/SessionForm'
import SessionHistory from './components/SessionHistory'
import Analytics from './components/Analytics'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const triggerRefresh = () => {
    setRefreshTrigger(prev => prev + 1)
  }

  return (
    <div className="app-container">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">🏋️ Athlete Training Management</span>
        </div>
      </nav>

      <div className="container-fluid mt-4">
        <ul className="nav nav-tabs mb-4" role="tablist">
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              📊 Dashboard
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'register' ? 'active' : ''}`}
              onClick={() => setActiveTab('register')}
            >
              ➕ Register Athlete
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'athletes' ? 'active' : ''}`}
              onClick={() => setActiveTab('athletes')}
            >
              👥 Athletes
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'session' ? 'active' : ''}`}
              onClick={() => setActiveTab('session')}
            >
              📝 Log Session
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
            >
              📋 Session History
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => setActiveTab('analytics')}
            >
              📈 Analytics
            </button>
          </li>
        </ul>

        {activeTab === 'dashboard' && <Dashboard key={refreshTrigger} />}
        {activeTab === 'register' && <AthleteForm onSuccess={() => { setActiveTab('athletes'); triggerRefresh(); }} />}
        {activeTab === 'athletes' && <AthleteList key={refreshTrigger} />}
        {activeTab === 'session' && <SessionForm onSuccess={() => { setActiveTab('history'); triggerRefresh(); }} />}
        {activeTab === 'history' && <SessionHistory key={refreshTrigger} />}
        {activeTab === 'analytics' && <Analytics key={refreshTrigger} />}
      </div>
    </div>
  )
}

export default App

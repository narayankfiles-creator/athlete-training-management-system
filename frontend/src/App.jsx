import { useState, useContext } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Dashboard from './components/Dashboard'
import AthleteForm from './components/AthleteForm'
import AthleteList from './components/AthleteList'
import SessionForm from './components/SessionForm'
import SessionHistory from './components/SessionHistory'
import Analytics from './components/Analytics'
import Recommendations from './components/Recommendations'
import Login from './components/Login'
import Signup from './components/Signup'
import { AuthContext } from './contexts/AuthContext'

function App() {
  const { isAuthenticated, user, login, logout, loading } = useContext(AuthContext)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [authView, setAuthView] = useState('login') // 'login' or 'signup'

  const triggerRefresh = () => {
    setRefreshTrigger(prev => prev + 1)
  }

  const handleLoginSuccess = (userData) => {
    login(userData, localStorage.getItem('token'))
  }

  const handleSignupSuccess = (userData) => {
    login(userData, localStorage.getItem('token'))
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <>
        {authView === 'login' ? (
          <Login 
            onLoginSuccess={handleLoginSuccess}
            onSignupClick={() => setAuthView('signup')}
          />
        ) : (
          <Signup 
            onSignupSuccess={handleSignupSuccess}
            onLoginClick={() => setAuthView('login')}
          />
        )}
      </>
    )
  }

  return (
    <div className="app-container">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">🏋️ Athlete Training Management</span>
          <div className="ms-auto d-flex align-items-center gap-3">
            <span className="text-light">Welcome, {user?.username || 'User'}!</span>
            <button 
              className="btn btn-outline-light btn-sm"
              onClick={() => logout()}
            >
              Logout
            </button>
          </div>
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
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'recommendations' ? 'active' : ''}`}
              onClick={() => setActiveTab('recommendations')}
            >
              💡 Recommendations
            </button>
          </li>
        </ul>

        {activeTab === 'dashboard' && <Dashboard key={refreshTrigger} />}
        {activeTab === 'register' && <AthleteForm onSuccess={() => { setActiveTab('athletes'); triggerRefresh(); }} />}
        {activeTab === 'athletes' && <AthleteList key={refreshTrigger} />}
        {activeTab === 'session' && <SessionForm onSuccess={() => { setActiveTab('history'); triggerRefresh(); }} />}
        {activeTab === 'history' && <SessionHistory key={refreshTrigger} />}
        {activeTab === 'analytics' && <Analytics key={refreshTrigger} />}
        {activeTab === 'recommendations' && <Recommendations key={refreshTrigger} />}
      </div>
    </div>
  )
}

export default App

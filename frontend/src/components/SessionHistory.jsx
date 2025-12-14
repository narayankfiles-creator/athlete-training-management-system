import { useState, useEffect } from 'react'
import { getAthletes, getSessions, deleteSession } from '../services/api'
import './SessionHistory.css'

function SessionHistory() {
  const [athletes, setAthletes] = useState([])
  const [selectedAthlete, setSelectedAthlete] = useState('')
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    fetchAthletes()
  }, [])

  useEffect(() => {
    if (selectedAthlete) {
      fetchSessions()
    } else {
      setSessions([])
    }
  }, [selectedAthlete, page])

  const fetchAthletes = async () => {
    try {
      const response = await getAthletes(1, 100)
      setAthletes(response.data.athletes || [])
    } catch (err) {
      console.error('Failed to load athletes', err)
    }
  }

  const fetchSessions = async () => {
    if (!selectedAthlete) return

    try {
      setLoading(true)
      const response = await getSessions(selectedAthlete, page, 10)
      setSessions(response.data.sessions || [])
      setTotalPages(response.data.pagination?.pages || 1)
      setError('')
    } catch (err) {
      setError('Failed to load sessions')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Delete this session?')) {
      try {
        await deleteSession(id)
        fetchSessions()
      } catch (err) {
        setError('Failed to delete session')
      }
    }
  }

  return (
    <div className="session-history-container">
      <div className="mb-3">
        <label htmlFor="athlete_select" className="form-label">Select Athlete</label>
        <select
          className="form-select"
          id="athlete_select"
          value={selectedAthlete}
          onChange={(e) => {
            setSelectedAthlete(e.target.value)
            setPage(1)
          }}
        >
          <option value="">Choose an athlete</option>
          {athletes.map(athlete => (
            <option key={athlete._id} value={athlete._id}>{athlete.name}</option>
          ))}
        </select>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading && <div className="alert alert-info">Loading sessions...</div>}

      {selectedAthlete && sessions.length === 0 && !loading && (
        <div className="alert alert-info">No sessions found for this athlete.</div>
      )}

      {sessions.length > 0 && (
        <>
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Date</th>
                  <th>Activity</th>
                  <th>Duration (min)</th>
                  <th>Reps</th>
                  <th>Score</th>
                  <th>Notes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sessions.map(session => (
                  <tr key={session._id}>
                    <td>{new Date(session.date).toLocaleDateString()}</td>
                    <td>{session.activity_type}</td>
                    <td>{session.duration}</td>
                    <td>{session.repetitions || '-'}</td>
                    <td>{session.scores && session.scores[0] ? session.scores[0] : '-'}</td>
                    <td>{session.notes || '-'}</td>
                    <td>
                      <button 
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(session._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <nav className="mt-4">
              <ul className="pagination justify-content-center">
                <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                  <button 
                    className="page-link" 
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                  >
                    Previous
                  </button>
                </li>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <li key={p} className={`page-item ${page === p ? 'active' : ''}`}>
                    <button 
                      className="page-link" 
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </button>
                  </li>
                ))}
                <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                  <button 
                    className="page-link" 
                    onClick={() => setPage(page + 1)}
                    disabled={page === totalPages}
                  >
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </>
      )}
    </div>
  )
}

export default SessionHistory

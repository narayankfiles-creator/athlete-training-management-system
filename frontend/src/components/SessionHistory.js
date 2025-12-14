import React, { useState, useEffect } from 'react';
import { sessionAPI } from '../services/api';
import '../styles/SessionHistory.css';

function SessionHistory({ athleteId }) {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchSessions();
  }, [athleteId, page]);

  const fetchSessions = async () => {
    if (!athleteId) return;
    
    setLoading(true);
    try {
      const response = await sessionAPI.getByAthlete(athleteId, page, 20);
      setSessions(response.data.sessions);
      setTotalPages(response.data.pagination.pages);
    } catch (err) {
      setError('Error fetching sessions');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this session?')) {
      try {
        await sessionAPI.delete(id);
        fetchSessions();
      } catch (err) {
        alert('Error deleting session');
      }
    }
  };

  if (!athleteId) return <div className="alert alert-info">Select an athlete to view sessions</div>;
  if (loading) return <div className="alert alert-info">Loading sessions...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="session-history">
      <h3>Training Sessions</h3>
      
      {sessions.length === 0 ? (
        <div className="alert alert-info">No training sessions logged yet</div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Activity</th>
                  <th>Duration (min)</th>
                  <th>Repetitions</th>
                  <th>Score</th>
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
                    <td>{session.scores || '-'}</td>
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

          <nav aria-label="Page navigation">
            <ul className="pagination">
              <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                <button
                  className="page-link"
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                >
                  Previous
                </button>
              </li>
              <li className="page-item active">
                <span className="page-link">Page {page} of {totalPages}</span>
              </li>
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
        </>
      )}
    </div>
  );
}

export default SessionHistory;

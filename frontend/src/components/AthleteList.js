import React, { useState, useEffect } from 'react';
import { athleteAPI } from '../services/api';
import '../styles/AthleteList.css';

function AthleteList({ onSelectAthlete }) {
  const [athletes, setAthletes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchAthletes();
  }, [page]);

  const fetchAthletes = async () => {
    setLoading(true);
    try {
      const response = await athleteAPI.getAll(page, 10);
      setAthletes(response.data.athletes);
      setTotalPages(response.data.pagination.pages);
    } catch (err) {
      setError('Error fetching athletes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this athlete?')) {
      try {
        await athleteAPI.delete(id);
        fetchAthletes();
      } catch (err) {
        alert('Error deleting athlete');
      }
    }
  };

  if (loading) return <div className="alert alert-info">Loading athletes...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="athlete-list">
      <h3>Athletes</h3>
      
      {athletes.length === 0 ? (
        <div className="alert alert-info">No athletes registered yet</div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Sport</th>
                  <th>Age</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {athletes.map(athlete => (
                  <tr key={athlete._id}>
                    <td>{athlete.name}</td>
                    <td>{athlete.email}</td>
                    <td>{athlete.sport}</td>
                    <td>{athlete.age}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-info me-2"
                        onClick={() => onSelectAthlete(athlete._id)}
                      >
                        View Details
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(athlete._id)}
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

export default AthleteList;

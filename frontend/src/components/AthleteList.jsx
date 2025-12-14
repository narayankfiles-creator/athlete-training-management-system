import { useState, useEffect } from 'react'
import { getAthletes, deleteAthlete } from '../services/api'
import './AthleteList.css'

function AthleteList() {
  const [athletes, setAthletes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    fetchAthletes()
  }, [page])

  const fetchAthletes = async () => {
    try {
      setLoading(true)
      const response = await getAthletes(page, 10)
      setAthletes(response.data.athletes || [])
      setTotalPages(response.data.pagination?.pages || 1)
      setError('')
    } catch (err) {
      setError('Failed to load athletes')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this athlete?')) {
      try {
        await deleteAthlete(id)
        fetchAthletes()
      } catch (err) {
        setError('Failed to delete athlete')
        console.error(err)
      }
    }
  }

  if (loading) return <div className="alert alert-info">Loading athletes...</div>

  return (
    <div className="athlete-list-container">
      {error && <div className="alert alert-danger">{error}</div>}
      
      {athletes.length === 0 ? (
        <div className="alert alert-info">No athletes found. Register one to get started!</div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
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
        </>
      )}
    </div>
  )
}

export default AthleteList

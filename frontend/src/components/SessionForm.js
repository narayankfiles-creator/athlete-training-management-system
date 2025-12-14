import React, { useState, useEffect } from 'react';
import { sessionAPI, athleteAPI } from '../services/api';
import '../styles/SessionForm.css';

const ACTIVITY_TYPES = ['running', 'gym', 'cricket nets', 'swimming', 'yoga', 'cycling', 'stretching'];

function SessionForm({ onSuccess, athleteId = null }) {
  const [athletes, setAthletes] = useState([]);
  const [formData, setFormData] = useState({
    athlete_id: athleteId || '',
    activity_type: '',
    date: new Date().toISOString().split('T')[0],
    duration: '',
    repetitions: '',
    scores: '',
    notes: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAthletes();
  }, []);

  const fetchAthletes = async () => {
    try {
      const response = await athleteAPI.getAll(1, 100);
      setAthletes(response.data.athletes);
    } catch (err) {
      console.error('Error fetching athletes:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const submitData = {
        ...formData,
        duration: parseInt(formData.duration),
        repetitions: formData.repetitions ? parseInt(formData.repetitions) : null,
        scores: formData.scores ? parseInt(formData.scores) : null
      };

      await sessionAPI.create(submitData);
      
      setFormData({
        athlete_id: athleteId || '',
        activity_type: '',
        date: new Date().toISOString().split('T')[0],
        duration: '',
        repetitions: '',
        scores: '',
        notes: ''
      });
      
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Error logging session');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="session-form">
      <h3>Log Training Session</h3>
      
      {error && <div className="alert alert-danger">{error}</div>}
      
      <div className="mb-3">
        <label htmlFor="athlete_id" className="form-label">Athlete *</label>
        <select
          className="form-control"
          id="athlete_id"
          name="athlete_id"
          value={formData.athlete_id}
          onChange={handleChange}
          required
        >
          <option value="">Select an athlete</option>
          {athletes.map(athlete => (
            <option key={athlete._id} value={athlete._id}>
              {athlete.name} - {athlete.sport}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label htmlFor="activity_type" className="form-label">Activity Type *</label>
        <select
          className="form-control"
          id="activity_type"
          name="activity_type"
          value={formData.activity_type}
          onChange={handleChange}
          required
        >
          <option value="">Select activity</option>
          {ACTIVITY_TYPES.map(activity => (
            <option key={activity} value={activity}>
              {activity.charAt(0).toUpperCase() + activity.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label htmlFor="date" className="form-label">Date *</label>
        <input
          type="date"
          className="form-control"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="duration" className="form-label">Duration (minutes) *</label>
        <input
          type="number"
          className="form-control"
          id="duration"
          name="duration"
          value={formData.duration}
          onChange={handleChange}
          min="1"
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="repetitions" className="form-label">Repetitions</label>
        <input
          type="number"
          className="form-control"
          id="repetitions"
          name="repetitions"
          value={formData.repetitions}
          onChange={handleChange}
          min="0"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="scores" className="form-label">Performance Score</label>
        <input
          type="number"
          className="form-control"
          id="scores"
          name="scores"
          value={formData.scores}
          onChange={handleChange}
          min="0"
          max="100"
          placeholder="0-100"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="notes" className="form-label">Notes</label>
        <textarea
          className="form-control"
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows="3"
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Logging...' : 'Log Session'}
      </button>
    </form>
  );
}

export default SessionForm;

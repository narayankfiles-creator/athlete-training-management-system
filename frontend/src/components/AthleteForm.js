import React, { useState, useEffect } from 'react';
import { athleteAPI } from '../services/api';
import '../styles/AthleteForm.css';

function AthleteForm({ onSuccess, existingAthlete = null }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    sport: '',
    age: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (existingAthlete) {
      setFormData(existingAthlete);
    }
  }, [existingAthlete]);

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
      if (existingAthlete?._id) {
        await athleteAPI.update(existingAthlete._id, formData);
      } else {
        await athleteAPI.create(formData);
      }
      
      setFormData({ name: '', email: '', sport: '', age: '' });
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving athlete');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="athlete-form">
      <h3>{existingAthlete?._id ? 'Edit Athlete' : 'Register New Athlete'}</h3>
      
      {error && <div className="alert alert-danger">{error}</div>}
      
      <div className="mb-3">
        <label htmlFor="name" className="form-label">Name *</label>
        <input
          type="text"
          className="form-control"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email *</label>
        <input
          type="email"
          className="form-control"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="sport" className="form-label">Sport *</label>
        <input
          type="text"
          className="form-control"
          id="sport"
          name="sport"
          value={formData.sport}
          onChange={handleChange}
          placeholder="e.g., Cricket, Running, Swimming"
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="age" className="form-label">Age *</label>
        <input
          type="number"
          className="form-control"
          id="age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          min="1"
          max="120"
          required
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Saving...' : 'Save Athlete'}
      </button>
    </form>
  );
}

export default AthleteForm;

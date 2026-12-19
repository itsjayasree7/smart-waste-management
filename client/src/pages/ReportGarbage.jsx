import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ReportGarbage() {
  const [formData, setFormData] = useState({
    area: '',
    landmark: '',
    description: '',
    wasteType: 'Household',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.description.trim().length < 10) {
      return setError('Description must be at least 10 characters long.');
    }

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${import.meta.env.VITE_API_URL}/reports`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        return setError(data.message || 'Failed to submit report');
      }

      setSuccess('Waste report submitted successfully!');
      setTimeout(() => navigate('/my-reports'), 1000);
    } catch (err) {
      setError('Server error. Please try again.');
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2>Report Garbage Problem</h2>
        {error && <div className="error-msg">{error}</div>}
        {success && <div className="success-msg">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Area</label>
            <input
              type="text"
              name="area"
              placeholder="e.g., Mogappair East"
              value={formData.area}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Landmark</label>
            <input
              type="text"
              name="landmark"
              placeholder="e.g., Near Bus Depot"
              value={formData.landmark}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Waste Type</label>
            <select name="wasteType" value={formData.wasteType} onChange={handleChange}>
              <option value="Household">Household</option>
              <option value="Plastic">Plastic</option>
              <option value="Construction">Construction</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Description (min 10 characters)</label>
            <textarea
              name="description"
              rows="4"
              placeholder="Describe the garbage issue..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Submit Report
          </button>
        </form>
      </div>
    </div>
  );
}

export default ReportGarbage;
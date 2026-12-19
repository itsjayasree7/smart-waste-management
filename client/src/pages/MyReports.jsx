import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function MyReports() {
  const [reports, setReports] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    area: '',
    landmark: '',
    description: '',
    wasteType: 'Household',
  });
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  const fetchMyReports = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/reports/my`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setReports(data);
    } catch (err) {
      setError('Failed to load reports');
    }
  };

  useEffect(() => {
    fetchMyReports();
  }, []);

  const startEdit = (report) => {
    setEditingId(report._id);
    setEditData({
      area: report.area,
      landmark: report.landmark,
      description: report.description,
      wasteType: report.wasteType,
    });
    setError('');
  };

  const handleUpdate = async (id) => {
    if (editData.description.trim().length < 10) {
      return setError('Description must be at least 10 characters.');
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/reports/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editData),
      });

      const data = await res.json();
      if (!res.ok) return setError(data.message || 'Update failed');

      setEditingId(null);
      fetchMyReports();
    } catch (err) {
      setError('Error updating report');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this report?')) return;

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/reports/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (!res.ok) return setError(data.message || 'Delete failed');

      fetchMyReports();
    } catch (err) {
      setError('Error deleting report');
    }
  };

  const getBadgeClass = (status) => {
    if (status === 'Collected') return 'badge badge-collected';
    if (status === 'In Progress') return 'badge badge-inprogress';
    return 'badge badge-reported';
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>My Waste Reports</h2>
        <Link to="/report" className="btn btn-primary" style={{ textDecoration: 'none' }}>
          + New Report
        </Link>
      </div>

      {error && <div className="error-msg">{error}</div>}

      {reports.length === 0 ? (
        <div className="card">
          <p>You have not submitted any waste reports yet.</p>
        </div>
      ) : (
        reports.map((report) => (
          <div key={report._id} className="card">
            {editingId === report._id ? (
              <div>
                <div className="form-group">
                  <label>Area</label>
                  <input
                    value={editData.area}
                    onChange={(e) => setEditData({ ...editData, area: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Landmark</label>
                  <input
                    value={editData.landmark}
                    onChange={(e) => setEditData({ ...editData, landmark: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Waste Type</label>
                  <select
                    value={editData.wasteType}
                    onChange={(e) => setEditData({ ...editData, wasteType: e.target.value })}
                  >
                    <option value="Household">Household</option>
                    <option value="Plastic">Plastic</option>
                    <option value="Construction">Construction</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    rows="3"
                    value={editData.description}
                    onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  />
                </div>
                <div className="actions-row">
                  <button onClick={() => handleUpdate(report._id)} className="btn btn-primary">
                    Save Changes
                  </button>
                  <button onClick={() => setEditingId(null)} className="btn btn-secondary">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3>
                    {report.area} — <span style={{ fontWeight: 400 }}>{report.landmark}</span>
                  </h3>
                  <span className={getBadgeClass(report.status)}>{report.status}</span>
                </div>
                <p><strong>Waste Type:</strong> {report.wasteType}</p>
                <p><strong>Description:</strong> {report.description}</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '0.5rem' }}>
                  Reported on: {new Date(report.date).toLocaleDateString()}
                </p>

                {report.status === 'Reported' && (
                  <div className="actions-row">
                    <button onClick={() => startEdit(report)} className="btn btn-secondary">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(report._id)} className="btn btn-danger">
                      Delete
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default MyReports;
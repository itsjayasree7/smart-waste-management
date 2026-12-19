import { useEffect, useState } from 'react';

function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  const fetchAllReports = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/reports`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setReports(data);
    } catch (err) {
      setError('Failed to load reports');
    }
  };

  useEffect(() => {
    fetchAllReports();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/reports/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) fetchAllReports();
    } catch (err) {
      setError('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this report permanently?')) return;

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/reports/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) fetchAllReports();
    } catch (err) {
      setError('Failed to delete report');
    }
  };

  const reportedCount = reports.filter((r) => r.status === 'Reported').length;
  const inProgressCount = reports.filter((r) => r.status === 'In Progress').length;
  const collectedCount = reports.filter((r) => r.status === 'Collected').length;

  const filteredReports =
    statusFilter === 'All'
      ? reports
      : reports.filter((r) => r.status === statusFilter);

  const getBadgeClass = (status) => {
    if (status === 'Collected') return 'badge badge-collected';
    if (status === 'In Progress') return 'badge badge-inprogress';
    return 'badge badge-reported';
  };

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>
      {error && <div className="error-msg">{error}</div>}

      <div className="stats-grid">
        <div className="stat-box">
          <h3>{reportedCount}</h3>
          <p>Reported</p>
        </div>
        <div className="stat-box">
          <h3>{inProgressCount}</h3>
          <p>In Progress</p>
        </div>
        <div className="stat-box">
          <h3>{collectedCount}</h3>
          <p>Collected</p>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <label style={{ fontWeight: 600 }}>Filter by Status:</label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #d1d5db' }}
        >
          <option value="All">All ({reports.length})</option>
          <option value="Reported">Reported</option>
          <option value="In Progress">In Progress</option>
          <option value="Collected">Collected</option>
        </select>
      </div>

      {filteredReports.length === 0 ? (
        <div className="card">
          <p>No reports found for this filter.</p>
        </div>
      ) : (
        filteredReports.map((report) => (
          <div key={report._id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>
                {report.area} — <span style={{ fontWeight: 400 }}>{report.landmark}</span>
              </h3>
              <span className={getBadgeClass(report.status)}>{report.status}</span>
            </div>
            <p><strong>Waste Type:</strong> {report.wasteType}</p>
            <p><strong>Description:</strong> {report.description}</p>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '0.35rem' }}>
              Reported by: {report.reportedBy?.name || 'Unknown'} ({report.reportedBy?.email || 'N/A'}) |{' '}
              {new Date(report.date).toLocaleDateString()}
            </p>

            <div className="actions-row" style={{ alignItems: 'center' }}>
              <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Update Status:</label>
              <select
                value={report.status}
                onChange={(e) => handleStatusChange(report._id, e.target.value)}
                style={{ padding: '0.45rem', borderRadius: '6px', border: '1px solid #d1d5db' }}
              >
                <option value="Reported">Reported</option>
                <option value="In Progress">In Progress</option>
                <option value="Collected">Collected</option>
              </select>
              <button onClick={() => handleDelete(report._id)} className="btn btn-danger">
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminDashboard;
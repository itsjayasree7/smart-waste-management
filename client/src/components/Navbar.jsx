import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <h2>Smart Waste Management</h2>
      <div className="nav-links">
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : user.role === 'admin' ? (
          <>
            <span>Admin: {user.name}</span>
            <Link to="/admin">Dashboard</Link>
            <button onClick={handleLogout} className="btn btn-logout">
              Logout
            </button>
          </>
        ) : (
          <>
            <span>Hi, {user.name}</span>
            <Link to="/report">Report Garbage</Link>
            <Link to="/my-reports">My Reports</Link>
            <button onClick={handleLogout} className="btn btn-logout">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
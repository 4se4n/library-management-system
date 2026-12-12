import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

export default function Navbar() {
  const { count } = useReadingList();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Library Catalog
      </Link>

      <div className="navbar-links">
        <Link to="/">Catalog</Link>
        <Link to="/book-space">Book a Space</Link>
        <Link to="/reading-list" className="reading-list-link">
          Reading List <span className="count-badge">{count}</span>
        </Link>

        {token ? (
          <button type="button" className="nav-btn" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="nav-btn primary">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
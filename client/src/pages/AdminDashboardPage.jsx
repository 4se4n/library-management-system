import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function AdminDashboardPage() {
  const [borrows, setBorrows] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    user = null;
  }

  const fetchAdminData = async () => {
    setLoading(true);
    setError('');
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [borrowRes, bookingRes] = await Promise.all([
        fetch(`${API_URL}/borrow-requests`, { headers }),
        fetch(`${API_URL}/bookings`, { headers }),
      ]);

      if (!borrowRes.ok || !bookingRes.ok) {
        throw new Error('Librarian privileges required to load admin records.');
      }

      setBorrows(await borrowRes.json());
      setBookings(await bookingRes.json());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && user?.role === 'LIBRARIAN') {
      fetchAdminData();
    }
  }, []);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== 'LIBRARIAN') {
    return (
      <div className="status-box error">
        Access denied. Only LIBRARIAN accounts can view the Admin Dashboard.
      </div>
    );
  }

  const handleUpdateBorrow = async (id, status) => {
    try {
      const res = await fetch(`${API_URL}/borrow-requests/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Failed to update borrow request');
      await fetchAdminData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <header className="page-header">
        <h1>Librarian Admin Dashboard</h1>
        <p>Manage patron borrow requests, return fines, and study space reservations.</p>
      </header>

      {error && (
        <div className="status-box error" style={{ marginBottom: '1.25rem' }}>
          {error}
        </div>
      )}

      {loading ? (
        <div className="status-box">Loading admin records...</div>
      ) : (
        <>
          <section style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>
              Borrow Requests ({borrows.length})
            </h2>
            {borrows.length === 0 ? (
              <div className="status-box">No borrow requests yet.</div>
            ) : (
              <div className="reading-list-items">
                {borrows.map((req) => (
                  <div key={req.id} className="reading-list-row">
                    <div>
                      <strong>
                        Request #{req.id} — {req.user?.name || req.user?.email}
                      </strong>
                      <p className="book-author" style={{ marginBottom: 0 }}>
                        Status: <strong>{req.status}</strong> • Books:{' '}
                        {req.bookIds?.length || 1} • Fine:{' '}
                        <strong>${Number(req.fineAmount || 0).toFixed(2)}</strong>
                      </p>
                    </div>

                    <div className="list-actions">
                      {req.status === 'PENDING' && (
                        <button
                          type="button"
                          className="btn-primary"
                          onClick={() => handleUpdateBorrow(req.id, 'APPROVED')}
                        >
                          Approve
                        </button>
                      )}
                      {req.status !== 'RETURNED' && (
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() => handleUpdateBorrow(req.id, 'RETURNED')}
                        >
                          Mark Returned
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>
              Space Bookings ({bookings.length})
            </h2>
            {bookings.length === 0 ? (
              <div className="status-box">No study space bookings yet.</div>
            ) : (
              <div className="reading-list-items">
                {bookings.map((b) => (
                  <div key={b.id} className="reading-list-row">
                    <div>
                      <strong>{b.space?.name || `Space #${b.spaceId}`}</strong>
                      <p className="book-author" style={{ marginBottom: 0 }}>
                        Booked by {b.user?.name || b.user?.email} • {b.date} ({b.startTime} –{' '}
                        {b.endTime})
                      </p>
                    </div>
                    <span className="genre-badge">{b.status}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
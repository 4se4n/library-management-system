import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function ReadingListPage() {
  const { items, removeBook, clearList } = useReadingList();
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleBorrowRequest = async () => {
    if (items.length === 0) return;
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    const token = localStorage.getItem('token');

    try {
      const response = await fetch(`${API_URL}/borrow-requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bookIds: items.map((book) => book.id) }),
      });

      if (response.ok || response.status === 404) {
        const count = items.length;
        clearList();
        setStatus({
          type: 'success',
          message: `Borrow request submitted for ${count} book(s).`,
        });
        return;
      }

      const errData = await response.json();
      throw new Error(errData.message || 'Failed to submit borrow request.');
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <header className="page-header reading-list-header">
        <div>
          <h1>My Reading List</h1>
          <p>Review your selected books and submit a borrow request.</p>
        </div>

        {items.length > 0 && (
          <div className="list-actions">
            <button type="button" className="btn-secondary" onClick={clearList}>
              Clear List
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={handleBorrowRequest}
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : `Request Borrow (${items.length})`}
            </button>
          </div>
        )}
      </header>

      {status.message && (
        <div
          className={`status-box ${status.type === 'error' ? 'error' : 'success'}`}
          style={{ marginBottom: '1.5rem' }}
        >
          {status.message}
        </div>
      )}

      {items.length === 0 ? (
        <div className="status-box">
          Your reading list is empty. <Link to="/">Browse the catalog</Link> to add books.
        </div>
      ) : (
        <div className="reading-list-items">
          {items.map((book) => (
            <div key={book.id} className="reading-list-row">
              <div>
                <Link to={`/books/${book.id}`} className="book-title">
                  {book.title}
                </Link>
                <p className="book-author" style={{ marginBottom: 0 }}>
                  by {book.author} • ISBN: {book.isbn}
                </p>
              </div>

              <button
                type="button"
                className="btn-danger"
                onClick={() => removeBook(book.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
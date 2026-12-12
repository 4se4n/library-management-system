import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchBook() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`${API_URL}/books/${id}`);
        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'Book not found.'
              : `Failed to load book (${response.status})`,
          );
        }
        const data = await response.json();
        setBook(data);
      } catch (err) {
        setError(err.message || 'Unable to load book details.');
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [id]);

  return (
    <div>
      <Link to="/" className="back-link">
        ← Back to Catalog
      </Link>

      {loading && <div className="status-box">Loading book details...</div>}

      {!loading && error && <div className="status-box error">Error: {error}</div>}

      {!loading && !error && book && (
        <article className="detail-card">
          {book.genre?.name && <span className="genre-badge">{book.genre.name}</span>}
          <h1>{book.title}</h1>
          <p className="detail-author">by {book.author}</p>

          <div className="detail-grid">
            <div className="detail-item">
              <span>ISBN</span>
              <strong>{book.isbn}</strong>
            </div>

            <div className="detail-item">
              <span>Genre</span>
              <strong>{book.genre?.name || 'Uncategorized'}</strong>
            </div>

            <div className="detail-item">
              <span>Available Copies</span>
              <strong>
                {book.availableCopies ?? book.totalCopies} of {book.totalCopies}
              </strong>
            </div>

            <div className="detail-item">
              <span>Status</span>
              <strong>
                {(book.availableCopies ?? book.totalCopies) > 0
                  ? 'Available to Borrow'
                  : 'Checked Out'}
              </strong>
            </div>
          </div>

          {book.genre?.description && (
            <p style={{ marginTop: '1.5rem', color: '#475569' }}>
              <strong>About {book.genre.name}:</strong> {book.genre.description}
            </p>
          )}
        </article>
      )}
    </div>
  );
}
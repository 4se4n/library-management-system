import { useEffect, useState } from 'react';
import BookCard from './BookCard';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams();
        if (genreId) params.append('genreId', genreId);
        if (search) params.append('search', search);

        const queryString = params.toString();
        const url = `${API_URL}/books${queryString ? `?${queryString}` : ''}`;

        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Failed to load books (${response.status})`);
        }

        const result = await response.json();
        const items = Array.isArray(result) ? result : (result.data ?? []);
        setBooks(items);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Unable to fetch books.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBooks();
    return () => controller.abort();
  }, [genreId, search]);

  if (loading) {
    return <div className="status-box">Loading catalog...</div>;
  }

  if (error) {
    return <div className="status-box error">Error: {error}</div>;
  }

  if (books.length === 0) {
    return (
      <div className="status-box">
        No books matched your current search or genre filter.
      </div>
    );
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
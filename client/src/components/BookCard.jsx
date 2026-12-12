import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  const available = book.availableCopies ?? book.totalCopies;

  return (
    <Link to={`/books/${book.id}`} className="book-card">
      <div>
        {book.genre?.name && <span className="genre-badge">{book.genre.name}</span>}
        <h2 className="book-title">{book.title}</h2>
        <p className="book-author">by {book.author}</p>
      </div>

      <div className="book-meta">
        <span>ISBN: {book.isbn}</span>
        <span>
          {available} / {book.totalCopies} available
        </span>
      </div>
    </Link>
  );
}
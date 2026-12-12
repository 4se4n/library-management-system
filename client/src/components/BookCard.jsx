import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

export default function BookCard({ book }) {
  const { items, addBook, removeBook } = useReadingList();
  const isSaved = items.some((item) => item.id === book.id);
  const available = book.availableCopies ?? book.totalCopies;

  const handleToggleList = (e) => {
    e.preventDefault();
    if (isSaved) {
      removeBook(book.id);
    } else {
      addBook(book);
    }
  };

  return (
    <Link to={`/books/${book.id}`} className="book-card">
      <div>
        {book.genre?.name && <span className="genre-badge">{book.genre.name}</span>}
        <h2 className="book-title">{book.title}</h2>
        <p className="book-author">by {book.author}</p>
      </div>

      <div>
        <div className="book-meta">
          <span>ISBN: {book.isbn}</span>
          <span>
            {available} / {book.totalCopies} available
          </span>
        </div>

        <button
          type="button"
          className={isSaved ? 'btn-secondary card-btn' : 'btn-primary card-btn'}
          onClick={handleToggleList}
        >
          {isSaved ? 'Remove from Reading List' : '+ Add to Reading List'}
        </button>
      </div>
    </Link>
  );
}
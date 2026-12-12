import { Link, Route, Routes } from 'react-router-dom';
import BookDetail from './pages/BookDetail';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <div>
      <nav className="navbar">
        <Link to="/">Library Catalog</Link>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
        </Routes>
      </main>
    </div>
  );
}
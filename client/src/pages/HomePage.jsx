import { useCallback, useEffect, useState } from 'react';
import BookGrid from '../components/BookGrid';
import SearchBar from '../components/SearchBar';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);

  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);

  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await fetch(`${API_URL}/genres`);
        if (!response.ok) return;
        const result = await response.json();
        const items = Array.isArray(result) ? result : (result.data ?? []);
        setGenres(items);
      } catch {
        // Keep genre list empty if genres endpoint is unreachable
      }
    }

    fetchGenres();
  }, []);

  return (
    <div>
      <header className="page-header">
        <h1>Library Catalog</h1>
        <p>Browse our collection, filter by genre, or search by title and author.</p>
      </header>

      <div className="controls-bar">
        <SearchBar onSearch={handleSearch} />

        <select
          className="genre-select"
          value={genreId}
          onChange={(e) => setGenreId(e.target.value)}
          aria-label="Filter by genre"
        >
          <option value="">All Genres</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </div>

      <BookGrid genreId={genreId} search={search} />
    </div>
  );
}
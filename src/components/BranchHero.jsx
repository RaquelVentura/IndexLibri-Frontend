import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import http from '../api/http';
import Cover from './Cover.jsx';
import Icon from './Icon.jsx';

export default function BranchHero({ onSearch }) {
  const [suggestions, setSuggestions] = useState({ data: [], personalized: false });
  const [text, setText] = useState('');

  useEffect(() => {
    // Sin sugerencias el inicio sigue funcionando
    http.get('/sugerencias').then(({ data }) => setSuggestions(data)).catch(() => {});
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    if (text.trim()) onSearch(text.trim());
  }

  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Biblioteca Ventura</h1>
        <form onSubmit={handleSubmit} className="search" role="search">
          <Icon name="buscar" />
          <input
            type="search"
            aria-label="Buscar libros"
            placeholder="Título, autor o ISBN"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <button type="submit">Buscar</button>
        </form>
      </div>

      {suggestions.data.length > 0 && (
        <div className="hero-books">
          <p>{suggestions.personalized ? 'Sugeridos para ti' : 'Descubre algo nuevo'}</p>
          {suggestions.data.map((book) => (
            <Link key={book.id} to={`/libros/${book.id}`} aria-label={`${book.title}, de ${book.author}`}>
              <Cover book={book} decorative />
            </Link>
          ))}
        </div>
      )}

      <svg className="hero-branch" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-10 74C200 40 420 62 700 60s520-4 760-30" stroke="#a8683a" strokeWidth="20" fill="none" />
        <path d="M-10 70C200 36 420 57 700 55s520-4 760-30" stroke="#c98a55" strokeWidth="4" fill="none" />
      </svg>
      <svg className="hero-bird" viewBox="0 0 120 200" aria-hidden="true">
        <use href="#ave" />
      </svg>
    </section>
  );
}

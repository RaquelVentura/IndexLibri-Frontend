import { useState } from 'react';

const COLORS = 5;

// Ajusta la letra para que quepan el título y su palabra más larga
function titleSize(title = '') {
  const base = title.length > 60 ? 8.4 : title.length > 24 ? 10.5 : 13;
  const longestWord = Math.max(1, ...title.split(/\s+/).map((word) => word.length));
  return Math.min(base, 128 / longestWord);
}

// La foto del libro o, si no tiene, una portada diseñada con su título y autor
export default function Cover({ book, decorative = false }) {
  const [failedUrl, setFailedUrl] = useState(null);

  if (book.cover_url && book.cover_url !== failedUrl) {
    return (
      <span className="cover">
        <img
          src={book.cover_url}
          alt={decorative ? '' : `Portada de ${book.title}`}
          loading="lazy"
          onError={() => setFailedUrl(book.cover_url)}
        />
      </span>
    );
  }

  const id = book.id ?? 0;
  const length = book.title?.length ?? 0;
  const size = length > 60 ? 'cover-xlong' : length > 24 ? 'cover-long' : '';

  return (
    <span
      className={`cover cover-drawn cover-color-${id % COLORS} ${id % 2 ? 'cover-flip' : ''} ${size}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 60 100">
        <use href="#pluma" />
      </svg>
      <b style={{ fontSize: `${titleSize(book.title)}cqw` }}>{book.title}</b>
      <i>{book.author}</i>
    </span>
  );
}

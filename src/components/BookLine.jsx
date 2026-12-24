import { Link } from 'react-router-dom';
import Cover from './Cover.jsx';

// Miniatura con título y autor, para las tablas
export default function BookLine({ book }) {
  return (
    <span className="line">
      <Cover book={book} decorative />
      <span>
        <Link to={`/libros/${book.id}`}>{book.title}</Link>
        <small>{book.author}</small>
      </span>
    </span>
  );
}

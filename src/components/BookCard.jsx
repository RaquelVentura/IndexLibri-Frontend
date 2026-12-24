import { Link } from 'react-router-dom';
import Availability from './Availability.jsx';
import Cover from './Cover.jsx';

export default function BookCard({ book }) {
  return (
    <Link to={`/libros/${book.id}`} className="book-card">
      <Cover book={book} decorative />
      <span className="book-card-text">
        <strong>{book.title}</strong>
        <span>{book.author}</span>
        <Availability book={book} />
      </span>
    </Link>
  );
}

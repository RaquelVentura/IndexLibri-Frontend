import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import http from '../api/http';
import { errorMessage } from '../api/errors.js';
import { useAuth } from '../context/AuthContext.jsx';
import BackLink from '../components/BackLink.jsx';
import BookCard from '../components/BookCard.jsx';
import Cover from '../components/Cover.jsx';
import Dialog from '../components/Dialog.jsx';

export default function BookDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const isClient = user.role === 'cliente';

  const [book, setBook] = useState(null);
  const [related, setRelated] = useState([]);
  const [error, setError] = useState('');
  const [requesting, setRequesting] = useState(false);
  const [sent, setSent] = useState(false);
  const visited = useRef(null);

  useEffect(() => {
    let isCurrent = true;
    setBook(null);
    setRelated([]);
    setError('');
    window.scrollTo({ top: 0 });

    http
      .get(`/books/${id}`)
      .then(({ data }) => {
        if (!isCurrent) return undefined;
        setBook(data.data);
        const categoryId = data.data.category.id;

        if (isClient && visited.current !== id) {
          visited.current = id;
          http.post(`/categories/${categoryId}/visita`).catch(() => {});
        }
        return http
          .get('/books', { params: { category_id: categoryId, per_page: 7 } })
          .then((response) => {
            if (isCurrent) setRelated(response.data.data.filter((item) => String(item.id) !== id).slice(0, 6));
          })
          .catch(() => {});
      })
      .catch((err) => {
        if (!isCurrent) return;
        setError(err.response?.status === 404 ? 'Este libro ya no está en el catálogo.' : errorMessage(err));
      });

    return () => {
      isCurrent = false;
    };
  }, [id]);

  async function handleRequest() {
    setError('');
    setRequesting(true);
    try {
      await http.post('/loans', { book_id: book.id });
      setSent(true);
      const { data } = await http.get(`/books/${id}`);
      setBook(data.data);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setRequesting(false);
    }
  }

  if (!book) {
    return (
      <main className="page">
        <BackLink to="/">Libros</BackLink>
        {error ? <p className="alert alert-error" role="alert">{error}</p> : <p>Cargando…</p>}
      </main>
    );
  }

  const facts = [
    ['Categoría', book.category.name],
    ['Editorial', book.publisher],
    ['Año', book.published_year],
    ['ISBN', book.isbn],
  ];

  return (
    <main>
      <section className="detail-head">
        <BackLink to="/">Libros</BackLink>
        <div className="detail">
          <Cover book={book} />
          <div>
            <h1>{book.title}</h1>
            <p className="detail-author">{book.author}</p>
            <p className={`mark ${book.is_available ? '' : 'mark-warn'}`}>
              {book.available_copies} de {book.total_copies} {book.total_copies === 1 ? 'ejemplar' : 'ejemplares'}{' '}
              {book.total_copies === 1 ? 'disponible' : 'disponibles'}
            </p>
            {error && <p className="alert alert-error" role="alert">{error}</p>}
            <div className="detail-actions">
              {isClient ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!book.is_available || requesting}
                  onClick={handleRequest}
                >
                  {book.is_available ? 'Solicitar préstamo' : 'Sin ejemplares por ahora'}
                </button>
              ) : (
                <Link className="btn btn-primary" to={`/libros/${book.id}/editar`}>Editar libro</Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="page">
        <dl className="facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value || 'Sin registrar'}</dd>
            </div>
          ))}
        </dl>
        {book.description && <p className="description">{book.description}</p>}

        {related.length > 0 && (
          <>
            <h2 className="section-title">De la misma categoría</h2>
            <div className="book-grid">
              {related.map((item) => (
                <BookCard key={item.id} book={item} />
              ))}
            </div>
          </>
        )}
      </div>

      {sent && (
        <Dialog title="Solicitud enviada" centered onClose={() => setSent(false)}>
          <p>
            Pediste <strong>{book.title}</strong>. Cuando la biblioteca lo apruebe, aparecerá como prestado en Mis
            préstamos.
          </p>
          <div className="actions">
            <button type="button" className="btn btn-line" onClick={() => navigate('/', { state: { home: true } })}>
              Seguir buscando
            </button>
            <button type="button" className="btn" onClick={() => navigate('/prestamos')}>
              Ver mis préstamos
            </button>
          </div>
        </Dialog>
      )}
    </main>
  );
}

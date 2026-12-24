import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import http from '../api/http';
import { errorMessage } from '../api/errors.js';
import { useAuth } from '../context/AuthContext.jsx';
import Cover from '../components/Cover.jsx';
import PasswordInput from '../components/PasswordInput.jsx';

// Acompañan al ave si la biblioteca está vacía o no responde
const DEFAULT_BOOKS = [
  { id: 1, title: 'Demian', author: 'Hermann Hesse' },
  { id: 2, title: 'Jícaras tristes', author: 'Alfredo Espino' },
];

export default function Login() {
  const { user, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [books, setBooks] = useState([]);

  useEffect(() => {
    http
      .get('/libros-de-bienvenida')
      .then(({ data }) => setBooks(data.data.length === 2 ? data.data : DEFAULT_BOOKS))
      .catch(() => setBooks(DEFAULT_BOOKS));
  }, []);

  if (user) {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(errorMessage(err, 'No se pudo iniciar sesión.'));
      setSubmitting(false);
    }
  }

  return (
    <main className="login">
      <div className="login-panel">
        <p className="login-brand">IndexLibri</p>

        <div className="login-scene" aria-hidden="true">
          <svg className="scene-wide" viewBox="0 0 880 894">
            <path d="M-10 668C190 596 420 640 640 622c70-6 130-30 190-74" stroke="#a8683a" strokeWidth="30" fill="none" strokeLinecap="round" />
            <path d="M-10 660C190 588 420 632 640 613" stroke="#c98a55" strokeWidth="5" fill="none" />
            <path d="M700 612c40 20 66 48 84 92" stroke="#a8683a" strokeWidth="15" fill="none" strokeLinecap="round" />
            <use href="#hojas" x="822" y="488" width="76" height="60" />
            <use href="#hojas" x="778" y="684" width="66" height="52" />
            <use href="#hojas" x="60" y="560" width="70" height="60" />
          </svg>
          <svg className="scene-narrow" viewBox="0 0 370 490">
            <path d="M-10 366C70 338 160 354 250 346c50-5 90-22 130-46 60-36 140-50 260-60" stroke="#a8683a" strokeWidth="15" fill="none" />
            <use href="#hojas" x="318" y="282" width="40" height="32" />
          </svg>
          {books.map((book, index) => (
            <span key={book.id} className={`scene-book scene-book-${index + 1}`}>
              <Cover book={book} decorative />
            </span>
          ))}
          <svg className="scene-bird" viewBox="0 0 120 200">
            <use href="#ave" />
          </svg>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <h1>Hola de nuevo</h1>
          <p>Entra a la Biblioteca Ventura.</p>
          <label>
            Correo electrónico
            <input
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            Contraseña
            <PasswordInput
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          {error && <p className="alert alert-error" role="alert">{error}</p>}
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Ingresando…' : 'Ingresar'}
          </button>
        </form>
      </div>
    </main>
  );
}

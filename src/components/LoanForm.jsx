import { useEffect, useState } from 'react';
import http from '../api/http';
import { errorMessage } from '../api/errors.js';
import fetchAll from '../api/fetchAll.js';
import useLastCondition from '../hooks/useLastCondition.js';
import useReaderHistory from '../hooks/useReaderHistory.js';
import Availability from './Availability.jsx';
import ConditionFields from './ConditionFields.jsx';
import Cover from './Cover.jsx';
import Dialog from './Dialog.jsx';
import ReaderNotice from './ReaderNotice.jsx';

export default function LoanForm({ onSaved, onClose }) {
  const [clients, setClients] = useState(null);
  const [books, setBooks] = useState(null);
  const [form, setForm] = useState({ user_id: '', book_id: '' });
  const { history, error: historyError } = useReaderHistory(form.user_id);
  const [review, setReview] = useLastCondition(form.book_id);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([http.get('/clientes'), fetchAll('/books', { only_available: 1 })])
      .then(([response, available]) => {
        setClients(response.data.data);
        setBooks(available);
      })
      .catch((err) => setError(errorMessage(err)));
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await http.post('/loans', { ...form, ...review });
      onSaved();
      onClose();
    } catch (err) {
      setError(errorMessage(err));
      setSaving(false);
    }
  }

  const book = books?.find(({ id }) => String(id) === form.book_id);

  return (
    <Dialog title="Registrar préstamo" onClose={onClose}>
      <form onSubmit={handleSubmit} className="fields">
        <label>
          Lector
          <select name="user_id" value={form.user_id} onChange={handleChange} required>
            <option value="">{clients ? 'Elige un lector' : 'Cargando…'}</option>
            {clients?.map((client) => (
              <option key={client.id} value={client.id}>{client.name} ({client.email})</option>
            ))}
          </select>
          {clients?.length === 0 && <small>Todavía no hay cuentas con rol Cliente.</small>}
        </label>
        <ReaderNotice history={history} error={historyError} />
        <label>
          Libro
          <select name="book_id" value={form.book_id} onChange={handleChange} required>
            <option value="">{books ? 'Elige un libro disponible' : 'Cargando…'}</option>
            {books?.map((item) => (
              <option key={item.id} value={item.id}>{item.title}, {item.author}</option>
            ))}
          </select>
        </label>
        {book && (
          <div className="line line-box">
            <Cover book={book} decorative />
            <span>
              <strong>{book.title}</strong>
              <small>{book.author}</small>
              <Availability book={book} />
            </span>
          </div>
        )}
        {book && <ConditionFields label="¿Cómo sale el libro?" value={review} onChange={setReview} />}
        {error && <p className="alert alert-error" role="alert">{error}</p>}
        <div className="actions">
          <button type="button" className="btn btn-line" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn btn-primary" disabled={saving || Boolean(history?.lending_block_reason)}>Registrar</button>
        </div>
      </form>
    </Dialog>
  );
}

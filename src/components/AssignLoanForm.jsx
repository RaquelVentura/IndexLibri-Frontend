import { useEffect, useState } from 'react';
import http from '../api/http';

const EMPTY_FORM = { user_id: '', book_id: '' };

export default function AssignLoanForm({ onSubmit, onCancel }) {
  const [clients, setClients] = useState([]);
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    http.get('/clientes').then(({ data }) => setClients(data.data ?? data));
    http.get('/books', { params: { only_available: true } }).then(({ data }) => setBooks(data.data ?? data));
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="loan-form">
      <select name="user_id" value={form.user_id} onChange={handleChange} required>
        <option value="">Selecciona cliente</option>
        {clients.map((client) => (
          <option key={client.id} value={client.id}>
            {client.name} ({client.email})
          </option>
        ))}
      </select>
      <select name="book_id" value={form.book_id} onChange={handleChange} required>
        <option value="">Selecciona libro disponible</option>
        {books.map((book) => (
          <option key={book.id} value={book.id}>
            {book.title} — {book.author}
          </option>
        ))}
      </select>
      <div className="book-form-actions">
        <button type="submit">Registrar préstamo</button>
        <button type="button" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

import { useState } from 'react';
import http from '../api/http';
import { errorMessage } from '../api/errors.js';
import Dialog from './Dialog.jsx';

export default function CategoryForm({ onSaved, onClose }) {
  const [form, setForm] = useState({ name: '', description: '' });
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await http.post('/categories', form);
      onSaved();
      onClose();
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <Dialog title="Nueva categoría" onClose={onClose}>
      <form onSubmit={handleSubmit} className="fields">
        <label>
          Nombre
          <input name="name" value={form.name} onChange={handleChange} maxLength={100} required />
        </label>
        <label>
          Descripción
          <input name="description" value={form.description} onChange={handleChange} maxLength={255} placeholder="Opcional" />
        </label>
        {error && <p className="alert alert-error" role="alert">{error}</p>}
        <div className="actions">
          <button type="button" className="btn btn-line" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn btn-primary">Guardar categoría</button>
        </div>
      </form>
    </Dialog>
  );
}

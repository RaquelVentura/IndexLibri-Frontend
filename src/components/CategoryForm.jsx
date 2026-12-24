import { useState } from 'react';

const EMPTY_FORM = { name: '', description: '' };

export default function CategoryForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form);
    setForm(EMPTY_FORM);
  }

  return (
    <form onSubmit={handleSubmit} className="category-form">
      <input name="name" placeholder="Nombre de la categoría" value={form.name} onChange={handleChange} required />
      <input
        name="description"
        placeholder="Descripción (opcional)"
        value={form.description}
        onChange={handleChange}
      />
      <div className="book-form-actions">
        <button type="submit">Guardar</button>
        <button type="button" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

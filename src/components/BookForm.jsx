import { useEffect, useState } from 'react';

const EMPTY_FORM = {
  category_id: '',
  title: '',
  author: '',
  isbn: '',
  publisher: '',
  published_year: '',
  total_copies: 1,
  description: '',
};

export default function BookForm({ categories, initialValue, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (initialValue) {
      setForm({
        category_id: initialValue.category?.id ?? '',
        title: initialValue.title ?? '',
        author: initialValue.author ?? '',
        isbn: initialValue.isbn ?? '',
        publisher: initialValue.publisher ?? '',
        published_year: initialValue.published_year ?? '',
        total_copies: initialValue.total_copies ?? 1,
        description: initialValue.description ?? '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [initialValue]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="book-form">
      <select name="category_id" value={form.category_id} onChange={handleChange} required>
        <option value="">Selecciona categoría</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
      <input name="title" placeholder="Título" value={form.title} onChange={handleChange} required />
      <input name="author" placeholder="Autor" value={form.author} onChange={handleChange} required />
      <input name="isbn" placeholder="ISBN" value={form.isbn} onChange={handleChange} />
      <input name="publisher" placeholder="Editorial" value={form.publisher} onChange={handleChange} />
      <input
        name="published_year"
        type="number"
        placeholder="Año de publicación"
        value={form.published_year}
        onChange={handleChange}
      />
      <input
        name="total_copies"
        type="number"
        min="1"
        placeholder="Ejemplares"
        value={form.total_copies}
        onChange={handleChange}
        required
      />
      <textarea name="description" placeholder="Descripción" value={form.description} onChange={handleChange} />
      <div className="book-form-actions">
        <button type="submit">Guardar</button>
        <button type="button" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import http from '../api/http';
import { errorMessage } from '../api/errors.js';
import resizeImage from '../api/resizeImage.js';
import BackLink from '../components/BackLink.jsx';
import Cover from '../components/Cover.jsx';
import Icon from '../components/Icon.jsx';
import useCategories from '../hooks/useCategories.js';

const EMPTY = {
  title: '',
  author: '',
  category_id: '',
  isbn: '',
  publisher: '',
  published_year: '',
  total_copies: 1,
  description: '',
};

export default function BookEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { categories } = useCategories();
  const fileInput = useRef(null);
  // Si el libro se crea pero falla la foto, al reintentar no se duplica
  const savedId = useRef(id);

  const [book, setBook] = useState(id ? null : { id: 0, total_copies: 0, available_copies: 0 });
  const [form, setForm] = useState(EMPTY);
  const [cover, setCover] = useState({ file: null, url: null });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    http
      .get(`/books/${id}`)
      .then(({ data }) => {
        const loaded = data.data;
        setBook(loaded);
        setCover({ file: null, url: loaded.cover_url });
        setForm(
          Object.fromEntries(
            Object.keys(EMPTY).map((key) => [key, (key === 'category_id' ? loaded.category.id : loaded[key]) ?? ''])
          )
        );
      })
      .catch((err) => setError(errorMessage(err)));
  }, [id]);

  // Libera la vista previa anterior
  useEffect(() => () => cover.file && URL.revokeObjectURL(cover.url), [cover]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleFile(event) {
    const [selected] = event.target.files;
    event.target.value = '';
    if (!selected) return;
    try {
      const file = await resizeImage(selected);
      setCover({ file, url: URL.createObjectURL(file) });
      setError('');
    } catch {
      setError('No se pudo leer esa imagen. Usa una foto JPG, PNG o WebP.');
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      if (savedId.current) {
        await http.put(`/books/${savedId.current}`, form);
      } else {
        const { data } = await http.post('/books', form);
        savedId.current = data.data.id;
      }

      if (cover.file) {
        const body = new FormData();
        body.append('cover', cover.file);
        await http.post(`/books/${savedId.current}/portada`, body);
      } else if (!cover.url && book.cover_url) {
        await http.delete(`/books/${savedId.current}/portada`);
      }
      navigate(`/?buscar=${encodeURIComponent(form.title)}`, { replace: true });
    } catch (err) {
      setError(errorMessage(err));
      setSaving(false);
    }
  }

  const loaned = book ? book.total_copies - book.available_copies : 0;

  return (
    <main className="page">
      <BackLink to="/">Libros</BackLink>
      <h1>{id ? 'Editar libro' : 'Nuevo libro'}</h1>
      {error && <p className="alert alert-error" role="alert">{error}</p>}

      {book && (
        <form className="editor" onSubmit={handleSubmit}>
          <section className="panel editor-cover">
            <Cover
              book={{ id: book.id, title: form.title || 'Título', author: form.author || 'Autor', cover_url: cover.url }}
              decorative
            />
            <div>
              <h2>Portada</h2>
              <p className="muted">
                {cover.url ? 'Así se verá en el catálogo.' : 'Sin foto, el libro lleva una portada con su título.'}
              </p>
              <input ref={fileInput} type="file" accept="image/*" hidden onChange={handleFile} />
              <div className="editor-cover-actions">
                <button type="button" className="btn btn-small" onClick={() => fileInput.current.click()}>
                  <Icon name="camara" />
                  {cover.url ? 'Cambiar foto' : 'Subir foto'}
                </button>
                {cover.url && (
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-small"
                    onClick={() => setCover({ file: null, url: null })}
                  >
                    Quitar foto
                  </button>
                )}
              </div>
            </div>
          </section>

          <section className="panel fields fields-grid">
            <label className="field-full">
              Título
              <input name="title" value={form.title} onChange={handleChange} maxLength={200} required />
            </label>
            <label>
              Autor
              <input name="author" value={form.author} onChange={handleChange} maxLength={150} required />
            </label>
            <label>
              Categoría
              <select name="category_id" value={form.category_id} onChange={handleChange} required>
                <option value="">Elige una categoría</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </label>
            <label>
              Editorial
              <input name="publisher" value={form.publisher} onChange={handleChange} maxLength={150} placeholder="Opcional" />
            </label>
            <label>
              ISBN
              <input name="isbn" value={form.isbn} onChange={handleChange} maxLength={20} placeholder="Opcional" />
            </label>
            <label>
              Año
              <input name="published_year" type="number" min="1400" max="2100" value={form.published_year} onChange={handleChange} placeholder="Opcional" />
            </label>
            <label>
              Ejemplares
              <input name="total_copies" type="number" min={Math.max(1, loaned)} value={form.total_copies} onChange={handleChange} required />
              {loaned > 0 && <small>{loaned === 1 ? 'Hay 1 prestado o solicitado' : `Hay ${loaned} prestados o solicitados`}</small>}
            </label>
            <label className="field-full">
              Descripción
              <textarea name="description" rows="4" value={form.description} onChange={handleChange} placeholder="Opcional" />
            </label>
            <div className="actions field-full">
              <button type="button" className="btn btn-line" onClick={() => navigate('/')}>Cancelar</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Guardando…' : 'Guardar libro'}
              </button>
            </div>
          </section>
        </form>
      )}
    </main>
  );
}

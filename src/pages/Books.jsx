import { useEffect, useState } from 'react';
import http from '../api/http';
import { useAuth } from '../context/AuthContext.jsx';
import BookForm from '../components/BookForm.jsx';
import CategoryForm from '../components/CategoryForm.jsx';

export default function Books() {
  const { user } = useAuth();
  const canManage = user?.role === 'administrador' || user?.role === 'encargado';
  const isCliente = user?.role === 'cliente';

  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [editingBook, setEditingBook] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [message, setMessage] = useState('');
  const [categoryError, setCategoryError] = useState('');

  async function loadBooks() {
    const { data } = await http.get('/books', { params: { search } });
    setBooks(data.data ?? data);
  }

  async function loadCategories() {
    const { data } = await http.get('/categories');
    setCategories(data);
  }

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadBooks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  async function handleCreate(form) {
    await http.post('/books', form);
    setShowForm(false);
    setEditingBook(null);
    loadBooks();
  }

  async function handleUpdate(form) {
    await http.put(`/books/${editingBook.id}`, form);
    setShowForm(false);
    setEditingBook(null);
    loadBooks();
  }

  async function handleDelete(bookId) {
    await http.delete(`/books/${bookId}`);
    loadBooks();
  }

  async function handleRequestLoan(bookId) {
    setMessage('');
    try {
      await http.post('/loans', { book_id: bookId });
      setMessage('Préstamo solicitado correctamente.');
      loadBooks();
    } catch (err) {
      setMessage(err.response?.data?.message || 'No se pudo solicitar el préstamo.');
    }
  }

  async function handleCreateCategory(form) {
    setCategoryError('');
    try {
      await http.post('/categories', form);
      setShowCategoryForm(false);
      loadCategories();
    } catch (err) {
      setCategoryError(err.response?.data?.message || 'No se pudo crear la categoría.');
    }
  }

  return (
    <div className="page">
      <h1>Catálogo de libros</h1>
      <input
        placeholder="Buscar por título, autor o ISBN"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {canManage && (
        <div className="page-actions">
          <button
            onClick={() => {
              setEditingBook(null);
              setShowForm(true);
            }}
          >
            Nuevo libro
          </button>
          <button onClick={() => setShowCategoryForm(true)}>Nueva categoría</button>
        </div>
      )}

      {canManage && categories.length > 0 && (
        <p className="category-list">
          Categorías: {categories.map((category) => category.name).join(', ')}
        </p>
      )}

      {message && <p className="message">{message}</p>}

      {showForm && (
        <BookForm
          categories={categories}
          initialValue={editingBook}
          onSubmit={editingBook ? handleUpdate : handleCreate}
          onCancel={() => {
            setShowForm(false);
            setEditingBook(null);
          }}
        />
      )}

      {showCategoryForm && (
        <>
          {categoryError && <p className="error">{categoryError}</p>}
          <CategoryForm onSubmit={handleCreateCategory} onCancel={() => setShowCategoryForm(false)} />
        </>
      )}

      <table className="book-table">
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>Categoría</th>
            <th>Disponibles</th>
            {(canManage || isCliente) && <th>Acción</th>}
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.category?.name}</td>
              <td>
                {book.available_copies}/{book.total_copies}
              </td>
              <td>
                {isCliente && (
                  <button disabled={!book.is_available} onClick={() => handleRequestLoan(book.id)}>
                    Solicitar
                  </button>
                )}
                {canManage && (
                  <>
                    <button
                      onClick={() => {
                        setEditingBook(book);
                        setShowForm(true);
                      }}
                    >
                      Editar
                    </button>
                    <button onClick={() => handleDelete(book.id)}>Eliminar</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

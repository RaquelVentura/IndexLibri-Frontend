import { useState } from 'react';
import { Link } from 'react-router-dom';
import http from '../api/http';
import BookLine from '../components/BookLine.jsx';
import CategoryButton from '../components/CategoryButton.jsx';
import CategoryDrawer from '../components/CategoryDrawer.jsx';
import CategoryForm from '../components/CategoryForm.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Icon from '../components/Icon.jsx';
import Pagination from '../components/Pagination.jsx';
import SearchBox from '../components/SearchBox.jsx';
import useCategories from '../hooks/useCategories.js';
import useFilters from '../hooks/useFilters.js';
import usePaginatedList from '../hooks/usePaginatedList.js';

export default function ManageBooks() {
  const [params, setFilter] = useFilters();
  const search = params.get('buscar') ?? '';
  const category = params.get('categoria') ?? '';

  const { categories, reload: reloadCategories } = useCategories();
  const { items: books, meta, loading, error, setPage, reload } = usePaginatedList('/books', {
    search,
    category_id: category,
  });
  const [open, setOpen] = useState(Boolean(category));
  const [creatingCategory, setCreatingCategory] = useState(false);
  const [deleting, setDeleting] = useState(null);

  async function handleDelete() {
    await http.delete(`/books/${deleting.id}`);
    reload();
    reloadCategories();
  }

  return (
    <main className={`page ${open ? 'with-drawer' : ''}`}>
      {open && (
        <CategoryDrawer
          categories={categories}
          selected={category}
          onSelect={(id) => setFilter('categoria', id)}
          onClose={() => setOpen(false)}
        />
      )}

      <div>
        <div className="heading">
          <h1>Libros</h1>
          <button type="button" className="btn btn-line push" onClick={() => setCreatingCategory(true)}>
            Nueva categoría
          </button>
          <Link className="btn btn-primary" to="/libros/nuevo">
            <Icon name="mas" />
            Nuevo libro
          </Link>
        </div>

        <div className="toolbar">
          {!open && <CategoryButton open={open} onClick={() => setOpen(true)} />}
          <SearchBox value={search} onChange={(text) => setFilter('buscar', text)} />
        </div>

        {error && <p className="alert alert-error" role="alert">{error}</p>}
        {!loading && !error && books.length === 0 && <p className="empty">No hay libros que coincidan.</p>}

        {books.length > 0 && (
          <table className="table" aria-busy={loading}>
            <thead>
              <tr>
                <th>Libro</th>
                <th className="cell-wide">Categoría</th>
                <th>Disponibles</th>
                <th><span className="visually-hidden">Acciones</span></th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td className="cell-main"><BookLine book={book} /></td>
                  <td className="cell-wide">{book.category.name}</td>
                  <td>
                    <span className={`mark ${book.is_available ? '' : 'mark-warn'}`}>
                      {book.available_copies} de {book.total_copies}
                    </span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <Link className="btn btn-line btn-small" to={`/libros/${book.id}/editar`}>Editar</Link>
                      <button type="button" className="btn btn-outline-danger btn-small" onClick={() => setDeleting(book)}>
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <Pagination meta={meta} onChange={setPage} />
      </div>

      {creatingCategory && <CategoryForm onSaved={reloadCategories} onClose={() => setCreatingCategory(false)} />}
      {deleting && (
        <ConfirmDialog
          title={`¿Eliminar ${deleting.title}?`}
          action="Eliminar libro"
          onConfirm={handleDelete}
          onClose={() => setDeleting(null)}
        >
          Se borrará del catálogo con su portada. Esta acción no se puede deshacer.
        </ConfirmDialog>
      )}
    </main>
  );
}

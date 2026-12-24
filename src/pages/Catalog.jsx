import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import http from '../api/http';
import BookCard from '../components/BookCard.jsx';
import BranchHero from '../components/BranchHero.jsx';
import CategoryButton from '../components/CategoryButton.jsx';
import CategoryDrawer from '../components/CategoryDrawer.jsx';
import Pagination from '../components/Pagination.jsx';
import SearchBox from '../components/SearchBox.jsx';
import useCategories from '../hooks/useCategories.js';
import useFilters from '../hooks/useFilters.js';
import usePaginatedList from '../hooks/usePaginatedList.js';

export default function Catalog() {
  const location = useLocation();
  const [params, setFilter] = useFilters();
  const search = params.get('buscar') ?? '';
  const category = params.get('categoria') ?? '';
  const sort = params.get('orden') ?? '';

  const { categories } = useCategories();
  const { items: books, meta, loading, error, setPage } = usePaginatedList('/books', {
    search,
    category_id: category,
    sort,
    per_page: 24,
  });
  const [open, setOpen] = useState(Boolean(category));

  // Una vez en el catálogo, borrar la búsqueda o los filtros no regresa a la portada
  const filtering = Boolean(open || search || category || params.has('pagina'));
  const [browsing, setBrowsing] = useState(filtering);
  if (filtering && !browsing) setBrowsing(true);

  // Solo el logo y el menú devuelven al inicio, con el cajón guardado
  useEffect(() => {
    if (location.state?.home) {
      setOpen(false);
      setBrowsing(false);
    }
  }, [location.key]);

  function handleCategory(id) {
    setFilter('categoria', id);
    // El conteo alimenta las sugerencias; si falla no afecta al catálogo
    if (id) http.post(`/categories/${id}/visita`).catch(() => {});
  }

  const current = categories.find(({ id }) => String(id) === category);
  const total = meta && `${meta.total} ${meta.total === 1 ? 'libro' : 'libros'}`;

  return (
    <>
      {!browsing && <BranchHero onSearch={(text) => setFilter('buscar', text)} />}

      <main className={`page ${browsing ? '' : 'page-under-hero'} ${open ? 'with-drawer' : ''}`}>
        {open && (
          <CategoryDrawer
            categories={categories}
            selected={category}
            onSelect={handleCategory}
            onClose={() => setOpen(false)}
          />
        )}

        <div>
          {browsing && <h1 className="catalog-title">{current?.name ?? 'Todos los libros'}</h1>}
          <div className="toolbar">
            {!open && <CategoryButton open={open} onClick={() => setOpen(true)} />}
            {browsing && <SearchBox value={search} onChange={(text) => setFilter('buscar', text)} />}
            <span className="toolbar-note">{total}</span>
            <select
              className="push"
              aria-label="Orden"
              value={sort}
              onChange={(event) => setFilter('orden', event.target.value)}
            >
              <option value="">De la A a la Z</option>
              <option value="recientes">Más recientes</option>
            </select>
          </div>

          {error && <p className="alert alert-error" role="alert">{error}</p>}
          {!loading && !error && books.length === 0 && (
            <p className="empty">No encontramos libros así. Prueba con otra palabra o con otra categoría.</p>
          )}

          <div className="book-grid" aria-busy={loading}>
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          <Pagination meta={meta} onChange={setPage} />
        </div>
      </main>
    </>
  );
}

export default function Pagination({ meta, onChange }) {
  if (!meta || meta.last_page <= 1) {
    return null;
  }

  const { current_page: page, last_page: lastPage, total } = meta;

  return (
    <nav className="pagination" aria-label="Paginación">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Anterior
      </button>
      <span>
        Página {page} de {lastPage} ({total} en total)
      </span>
      <button disabled={page >= lastPage} onClick={() => onChange(page + 1)}>
        Siguiente
      </button>
    </nav>
  );
}

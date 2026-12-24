export default function Pagination({ meta, onChange }) {
  if (!meta || meta.total === 0) {
    return null;
  }

  const { current_page: page, last_page: lastPage, from, to, total } = meta;

  return (
    <nav className="pagination" aria-label="Paginación">
      <span>
        {from} a {to} de {total}
      </span>
      {lastPage > 1 && (
        <>
          <button type="button" className="btn btn-line btn-small" disabled={page <= 1} onClick={() => onChange(page - 1)}>
            Anterior
          </button>
          <button type="button" className="btn btn-line btn-small" disabled={page >= lastPage} onClick={() => onChange(page + 1)}>
            Siguiente
          </button>
        </>
      )}
    </nav>
  );
}

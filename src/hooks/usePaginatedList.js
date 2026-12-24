import { useEffect, useState } from 'react';
import http from '../api/http';

export default function usePaginatedList(url, filters = {}) {
  const filterKey = JSON.stringify(filters);
  const [result, setResult] = useState({ items: [], meta: null });
  const [selected, setSelected] = useState({ filterKey, page: 1 });
  const [version, setVersion] = useState(0);

  // Al cambiar la búsqueda o el filtro se vuelve a la primera página
  const page = selected.filterKey === filterKey ? selected.page : 1;

  useEffect(() => {
    let isCurrent = true;

    http.get(url, { params: { ...JSON.parse(filterKey), page } }).then(({ data }) => {
      // Descarta respuestas que llegan tarde, después de otra búsqueda o página
      if (!isCurrent) return;

      if (data.data.length === 0 && page > 1) {
        // La página quedó vacía, por ejemplo al eliminar su último registro
        setSelected({ filterKey, page: data.meta.last_page });
        return;
      }

      setResult({ items: data.data, meta: data.meta });
    });

    return () => {
      isCurrent = false;
    };
  }, [url, filterKey, page, version]);

  return {
    items: result.items,
    meta: result.meta,
    setPage: (newPage) => setSelected({ filterKey, page: newPage }),
    reload: () => setVersion((current) => current + 1),
  };
}

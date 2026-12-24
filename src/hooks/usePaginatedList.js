import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import http from '../api/http';
import { errorMessage } from '../api/errors.js';

export default function usePaginatedList(url, filters = {}) {
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Number.parseInt(params.get('pagina'), 10) || 1);
  const filterKey = JSON.stringify(filters);
  const [result, setResult] = useState({ items: [], meta: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);

  function setPage(newPage, options) {
    setParams((current) => {
      const next = new URLSearchParams(current);
      if (newPage > 1) next.set('pagina', newPage);
      else next.delete('pagina');
      return next;
    }, options);
  }

  useEffect(() => {
    let isCurrent = true;
    setLoading(true);

    http
      .get(url, { params: { ...JSON.parse(filterKey), page } })
      .then(({ data }) => {
        // Descarta respuestas que llegan tarde, después de otra búsqueda o página
        if (!isCurrent) return;

        if (data.data.length === 0 && page > 1) {
          // La página quedó vacía, por ejemplo al eliminar su último registro
          setPage(data.meta.last_page, { replace: true });
          return;
        }

        setResult({ items: data.data, meta: data.meta });
        setError('');
        setLoading(false);
      })
      .catch((err) => {
        if (!isCurrent) return;
        setError(errorMessage(err, 'No se pudo cargar la lista.'));
        setLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [url, filterKey, page, version]);

  return {
    items: result.items,
    meta: result.meta,
    loading,
    error,
    setPage: (newPage) => {
      setPage(newPage);
      window.scrollTo({ top: 0 });
    },
    reload: () => setVersion((current) => current + 1),
  };
}

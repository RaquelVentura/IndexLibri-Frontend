import { useCallback, useEffect, useState } from 'react';
import http from '../api/http';

export default function useCategories() {
  const [categories, setCategories] = useState([]);

  const reload = useCallback(() => {
    // Sin categorías el listado sigue funcionando
    http.get('/categories').then(({ data }) => setCategories(data)).catch(() => {});
  }, []);

  useEffect(reload, [reload]);

  return { categories, reload };
}

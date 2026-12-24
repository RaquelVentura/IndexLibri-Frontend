import { useSearchParams } from 'react-router-dom';

// Los filtros viven en la dirección, para no perderlos al volver de un libro
export default function useFilters() {
  const [params, setParams] = useSearchParams();

  function setFilter(name, value) {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(name, value);
        else next.delete(name);
        next.delete('pagina');
        return next;
      },
      { replace: true }
    );
  }

  return [params, setFilter];
}

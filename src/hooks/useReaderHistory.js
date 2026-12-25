import { useEffect, useState } from 'react';
import http from '../api/http';
import { errorMessage } from '../api/errors.js';

export default function useReaderHistory(userId) {
  const [history, setHistory] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let isCurrent = true;
    setHistory(null);
    setError('');
    if (!userId) return undefined;

    http
      .get(`/clientes/${userId}/historial`)
      .then(({ data }) => isCurrent && setHistory(data))
      .catch((err) => isCurrent && setError(errorMessage(err, 'No se pudo cargar el historial.')));

    return () => {
      isCurrent = false;
    };
  }, [userId]);

  return { history, error };
}

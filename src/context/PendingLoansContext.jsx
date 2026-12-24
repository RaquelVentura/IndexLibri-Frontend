import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import http from '../api/http';
import { useAuth } from './AuthContext.jsx';

const REFRESH_MS = 60_000;

const PendingLoansContext = createContext(null);

export function PendingLoansProvider({ children }) {
  const { user } = useAuth();
  const staffId = user && user.role !== 'cliente' ? user.id : null;
  const [pending, setPending] = useState(0);
  const lastRequest = useRef(0);

  const refresh = useCallback(async () => {
    if (staffId === null) return;
    const request = ++lastRequest.current;
    try {
      const { data } = await http.get('/loans', { params: { status: 'solicitado' } });
      // Solo cuenta la consulta más reciente: una anterior puede llegar tarde
      if (request === lastRequest.current) setPending(data.meta.total);
    } catch {
      // Si falla, se conserva el último número y se reintenta en la próxima consulta
    }
  }, [staffId]);

  useEffect(() => {
    if (staffId === null) return undefined;

    function refreshIfVisible() {
      if (document.visibilityState === 'visible') refresh();
    }

    refresh();
    const timer = setInterval(refreshIfVisible, REFRESH_MS);
    document.addEventListener('visibilitychange', refreshIfVisible);

    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshIfVisible);
      lastRequest.current += 1;
      setPending(0);
    };
  }, [staffId, refresh]);

  return <PendingLoansContext.Provider value={{ pending, refresh }}>{children}</PendingLoansContext.Provider>;
}

export function usePendingLoans() {
  return useContext(PendingLoansContext);
}

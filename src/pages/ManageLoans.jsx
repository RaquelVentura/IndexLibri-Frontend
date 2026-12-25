import { useState } from 'react';
import http from '../api/http';
import { shortDate } from '../api/dates.js';
import { errorMessage } from '../api/errors.js';
import BookLine from '../components/BookLine.jsx';
import HandoverDialog from '../components/HandoverDialog.jsx';
import Icon from '../components/Icon.jsx';
import LoanForm from '../components/LoanForm.jsx';
import LoanStatus from '../components/LoanStatus.jsx';
import Pagination from '../components/Pagination.jsx';
import PendingCount from '../components/PendingCount.jsx';
import ReaderDialog from '../components/ReaderDialog.jsx';
import ReturnDialog from '../components/ReturnDialog.jsx';
import { usePendingLoans } from '../context/PendingLoansContext.jsx';
import useFilters from '../hooks/useFilters.js';
import usePaginatedList from '../hooks/usePaginatedList.js';

const FILTERS = [
  ['', 'Todos'],
  ['solicitado', 'Solicitados'],
  ['prestado', 'Prestados'],
  ['atrasado', 'Atrasados'],
  ['devuelto', 'Devueltos'],
  ['cancelado', 'Cancelados'],
];

export default function ManageLoans() {
  const [params, setFilter] = useFilters();
  const status = params.get('estado') ?? '';
  const { items: loans, meta, loading, error, setPage, reload } = usePaginatedList('/loans', { status });
  const { refresh: refreshPending } = usePendingLoans();
  const [creating, setCreating] = useState(false);
  const [delivering, setDelivering] = useState(null);
  const [returning, setReturning] = useState(null);
  const [reader, setReader] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState('');

  function refreshAll() {
    reload();
    refreshPending();
  }

  async function handleReject(loan) {
    setBusyId(loan.id);
    setActionError('');
    try {
      await http.post(`/loans/${loan.id}/rechazar`);
    } catch (err) {
      setActionError(errorMessage(err));
    } finally {
      setBusyId(null);
      refreshAll();
    }
  }

  return (
    <main className="page">
      <div className="heading">
        <h1>Préstamos</h1>
        <button type="button" className="btn btn-primary push" onClick={() => setCreating(true)}>
          <Icon name="mas" />
          <span>
            Registrar<span className="wide-only"> préstamo</span>
          </span>
        </button>
      </div>

      <div className="chips" role="group" aria-label="Filtrar por estado">
        {FILTERS.map(([value, label]) => (
          <button
            type="button"
            key={value}
            className="chip"
            aria-pressed={status === value}
            onClick={() => setFilter('estado', value)}
          >
            {label}
            {value === 'solicitado' && <PendingCount />}
          </button>
        ))}
      </div>

      {(actionError || error) && <p className="alert alert-error" role="alert">{actionError || error}</p>}
      {!loading && !error && loans.length === 0 && <p className="empty">No hay préstamos en este estado.</p>}

      {loans.length > 0 && (
        <table className="table" aria-busy={loading}>
          <thead>
            <tr>
              <th>Libro</th>
              <th>Lector</th>
              <th>Límite</th>
              <th>Estado</th>
              <th><span className="visually-hidden">Acciones</span></th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan) => (
              <tr key={loan.id}>
                <td className="cell-main"><BookLine book={loan.book} /></td>
                <td>
                  <button type="button" className="link" onClick={() => setReader(loan.user)}>{loan.user.name}</button>
                </td>
                <td className="cell-wide">{loan.status === 'solicitado' ? 'Al aprobar' : shortDate(loan.due_date)}</td>
                <td><LoanStatus status={loan.status} /></td>
                <td>
                  <div className="row-actions">
                    {loan.status === 'solicitado' && (
                      <>
                        <button type="button" className="btn btn-primary btn-small" disabled={busyId === loan.id} onClick={() => setDelivering(loan)}>
                          Aprobar
                        </button>
                        <button type="button" className="btn btn-outline-danger btn-small" disabled={busyId === loan.id} onClick={() => handleReject(loan)}>
                          Rechazar
                        </button>
                      </>
                    )}
                    {(loan.status === 'prestado' || loan.status === 'atrasado') && (
                      <button type="button" className="btn btn-small" onClick={() => setReturning(loan)}>
                        Marcar devuelto
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <Pagination meta={meta} onChange={setPage} />

      {creating && <LoanForm onSaved={reload} onClose={() => setCreating(false)} />}
      {delivering && <HandoverDialog loan={delivering} onSaved={refreshAll} onClose={() => setDelivering(null)} />}
      {returning && <ReturnDialog loan={returning} onSaved={reload} onClose={() => setReturning(null)} />}
      {reader && <ReaderDialog reader={reader} onClose={() => setReader(null)} />}
    </main>
  );
}

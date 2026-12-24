import { usePendingLoans } from '../context/PendingLoansContext.jsx';

export default function PendingCount() {
  const { pending } = usePendingLoans();

  if (pending === 0) {
    return null;
  }

  return (
    <span className="count">
      <span aria-hidden="true">{pending > 99 ? '99+' : pending}</span>
      <span className="visually-hidden">
        {pending === 1 ? ' (1 solicitud pendiente)' : ` (${pending} solicitudes pendientes)`}
      </span>
    </span>
  );
}

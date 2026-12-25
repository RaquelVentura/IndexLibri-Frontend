import { describeCondition } from '../api/conditions.js';

function count(amount, one, many) {
  return `${amount} ${amount === 1 ? one : many}`;
}

// Lo que conviene saber de un lector antes de prestarle
export default function ReaderNotice({ history, error }) {
  if (error) {
    return <p className="alert alert-error" role="alert">{error}</p>;
  }
  if (!history) {
    return null;
  }

  const { damaged, late, returned_well: well, damaged_loans: loans, lending_block_reason: blocked, notes } = history;
  const latest = loans[0];
  const totals = [
    well > 0 && count(well, 'libro devuelto bien', 'libros devueltos bien'),
    damaged > 0 && count(damaged, 'libro dañado', 'libros dañados'),
    late > 0 && count(late, 'entrega tarde', 'entregas tarde'),
  ].filter(Boolean).join(', ');

  return (
    <div className={`alert reader-notice ${blocked ? 'alert-error' : damaged || late ? 'alert-warn' : 'alert-info'}`} role="status">
      {blocked && <p><strong>No prestar por ahora:</strong> {blocked}</p>}
      <p>{totals ? `${totals}.` : 'Todavía no hay devoluciones revisadas.'}</p>
      {latest && (
        <p>Último daño: {latest.book}. {describeCondition(latest.condition_in, latest.condition_in_notes)}</p>
      )}
      {notes && <p>Notas: {notes}</p>}
    </div>
  );
}

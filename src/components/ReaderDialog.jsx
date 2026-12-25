import { useEffect, useState } from 'react';
import http from '../api/http';
import { describeCondition } from '../api/conditions.js';
import { shortDate } from '../api/dates.js';
import { errorMessage } from '../api/errors.js';
import useReaderHistory from '../hooks/useReaderHistory.js';
import Dialog from './Dialog.jsx';

export default function ReaderDialog({ reader, onSaved, onClose }) {
  const { history, error: historyError } = useReaderHistory(reader.id);
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!history) return;
    setForm({
      notes: history.notes ?? '',
      blocked: history.lending_block_reason !== null,
      reason: history.lending_block_reason ?? '',
    });
  }, [history]);

  function change(values) {
    setForm((current) => ({ ...current, ...values }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await http.put(`/clientes/${reader.id}/historial`, {
        notes: form.notes,
        lending_block_reason: form.blocked ? form.reason : null,
      });
      onSaved?.();
      onClose();
    } catch (err) {
      setError(errorMessage(err));
      setSaving(false);
    }
  }

  return (
    <Dialog title={reader.name} onClose={onClose}>
      {historyError && <p className="alert alert-error" role="alert">{historyError}</p>}
      {history && form && (
        <form className="fields" onSubmit={handleSubmit}>
          <dl className="facts facts-reader">
            <div><dt>Devueltos bien</dt><dd>{history.returned_well}</dd></div>
            <div><dt>Dañados</dt><dd>{history.damaged}</dd></div>
            <div><dt>Entregas tarde</dt><dd>{history.late}</dd></div>
          </dl>

          {history.damaged_loans.length > 0 && (
            <ul className="damage-list">
              {history.damaged_loans.map((loan) => (
                <li key={loan.id}>
                  <strong>{loan.book}</strong>
                  <small>{shortDate(loan.return_date)}</small>
                  <span>Salió: {describeCondition(loan.condition_out, loan.condition_out_notes)}</span>
                  <span>Volvió: {describeCondition(loan.condition_in, loan.condition_in_notes)}</span>
                </li>
              ))}
            </ul>
          )}

          <label>
            Notas
            <textarea
              value={form.notes}
              onChange={(event) => change({ notes: event.target.value })}
              maxLength={2000}
              rows={3}
              placeholder="Opcional. Solo las ve el personal"
            />
          </label>
          <label className="check">
            <input type="checkbox" checked={form.blocked} onChange={(event) => change({ blocked: event.target.checked })} />
            No prestar por ahora
          </label>
          {form.blocked && (
            <label>
              Motivo
              <input
                value={form.reason}
                onChange={(event) => change({ reason: event.target.value })}
                maxLength={300}
                pattern=".*\S.*"
                title="Escribe el motivo"
                required
              />
              <small>El lector no ve el motivo, solo que hable con la biblioteca.</small>
            </label>
          )}
          {error && <p className="alert alert-error" role="alert">{error}</p>}
          <div className="actions">
            <button type="button" className="btn btn-line" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>Guardar</button>
          </div>
        </form>
      )}
    </Dialog>
  );
}

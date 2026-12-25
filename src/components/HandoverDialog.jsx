import { useState } from 'react';
import http from '../api/http';
import { errorMessage } from '../api/errors.js';
import useLastCondition from '../hooks/useLastCondition.js';
import useReaderHistory from '../hooks/useReaderHistory.js';
import ConditionFields from './ConditionFields.jsx';
import Dialog from './Dialog.jsx';
import ReaderNotice from './ReaderNotice.jsx';

// Aprueba una solicitud y anota cómo sale el libro
export default function HandoverDialog({ loan, onSaved, onClose }) {
  const { history, error: historyError } = useReaderHistory(loan.user.id);
  const [review, setReview] = useLastCondition(loan.book.id);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await http.post(`/loans/${loan.id}/aprobar`, review);
      onSaved();
      onClose();
    } catch (err) {
      setError(errorMessage(err));
      setSaving(false);
    }
  }

  return (
    <Dialog title="Entregar libro" onClose={onClose}>
      <p><strong>{loan.book.title}</strong> para {loan.user.name}</p>
      <form className="fields" onSubmit={handleSubmit}>
        <ReaderNotice history={history} error={historyError} />
        <ConditionFields label="¿Cómo sale el libro?" value={review} onChange={setReview} />
        {error && <p className="alert alert-error" role="alert">{error}</p>}
        <div className="actions">
          <button type="button" className="btn btn-line" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn btn-primary" disabled={saving || Boolean(history?.lending_block_reason)}>
            Entregar
          </button>
        </div>
      </form>
    </Dialog>
  );
}

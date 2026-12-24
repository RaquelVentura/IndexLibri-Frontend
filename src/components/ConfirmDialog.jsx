import { useState } from 'react';
import { errorMessage } from '../api/errors.js';
import Dialog from './Dialog.jsx';

export default function ConfirmDialog({ title, children, action, onConfirm, onClose }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleConfirm() {
    setBusy(true);
    setError('');
    try {
      await onConfirm();
      onClose();
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  }

  return (
    <Dialog title={title} onClose={onClose}>
      <p>{children}</p>
      {error && <p className="alert alert-error" role="alert">{error}</p>}
      <div className="actions">
        <button type="button" className="btn btn-line" onClick={onClose}>Cancelar</button>
        <button type="button" className="btn btn-danger" onClick={handleConfirm} disabled={busy}>{action}</button>
      </div>
    </Dialog>
  );
}

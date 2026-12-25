import { useState } from 'react';
import http from '../api/http';
import { describeCondition } from '../api/conditions.js';
import { errorMessage } from '../api/errors.js';
import ConditionFields from './ConditionFields.jsx';
import Dialog from './Dialog.jsx';

const OUTCOMES = [
  ['no', 'Sin daños nuevos', 'Vuelve como salió, o con el desgaste normal.'],
  ['si', 'Con daños nuevos', 'Queda en el historial del lector.'],
];

export default function ReturnDialog({ loan, onSaved, onClose }) {
  const [review, setReview] = useState({
    condition: loan.condition_out ?? '',
    condition_notes: loan.condition_out_notes ?? '',
  });
  const [damaged, setDamaged] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await http.post(`/loans/${loan.id}/devolver`, { ...review, damaged: damaged === 'si' });
      onSaved();
      onClose();
    } catch (err) {
      setError(errorMessage(err));
      setSaving(false);
    }
  }

  return (
    <Dialog title="Recibir libro" onClose={onClose}>
      <p><strong>{loan.book.title}</strong>, de {loan.user.name}</p>
      <form className="fields" onSubmit={handleSubmit}>
        <p className="line-box">
          <strong>Cómo salió:</strong> {describeCondition(loan.condition_out, loan.condition_out_notes)}
        </p>
        <fieldset className="roles roles-inline">
          <legend>¿Se dañó en este préstamo?</legend>
          {OUTCOMES.map(([value, label, hint]) => (
            <label key={value} className="role">
              <input
                type="radio"
                name="damaged"
                value={value}
                checked={damaged === value}
                onChange={() => setDamaged(value)}
                required
              />
              <span>
                <strong>{label}</strong>
                {hint}
              </span>
            </label>
          ))}
        </fieldset>
        <ConditionFields label="¿Cómo vuelve el libro?" value={review} onChange={setReview} />
        {error && <p className="alert alert-error" role="alert">{error}</p>}
        <div className="actions">
          <button type="button" className="btn btn-line" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>Marcar devuelto</button>
        </div>
      </form>
    </Dialog>
  );
}

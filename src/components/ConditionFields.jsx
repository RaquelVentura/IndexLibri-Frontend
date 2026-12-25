import { CONDITIONS } from '../api/conditions.js';

export default function ConditionFields({ label, value, onChange }) {
  function handleChange(event) {
    const { name, value: text } = event.target;
    onChange((current) => ({ ...current, [name]: text }));
  }

  return (
    <>
      <label>
        {label}
        <select name="condition" value={value.condition} onChange={handleChange} required>
          <option value="">Elige un estado</option>
          {CONDITIONS.map(([id, text]) => (
            <option key={id} value={id}>{text}</option>
          ))}
        </select>
      </label>
      <label>
        Detalles
        <textarea
          name="condition_notes"
          value={value.condition_notes}
          onChange={handleChange}
          maxLength={500}
          rows={2}
          placeholder="Opcional. Por ejemplo: página 12 rayada"
        />
      </label>
    </>
  );
}

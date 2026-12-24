import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import http from '../api/http';
import { errorMessage } from '../api/errors.js';
import { ROLES } from '../api/roles.js';
import BackLink from '../components/BackLink.jsx';
import PasswordInput from '../components/PasswordInput.jsx';

export default function NewUser() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ role_id: String(ROLES[0].id), name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      await http.post('/users', form);
      navigate('/usuarios', { replace: true });
    } catch (err) {
      setError(errorMessage(err));
      setSaving(false);
    }
  }

  return (
    <main className="page">
      <BackLink to="/usuarios">Usuarios</BackLink>
      <h1>Nuevo usuario</h1>
      {error && <p className="alert alert-error" role="alert">{error}</p>}

      <form className="editor editor-user" onSubmit={handleSubmit}>
        <section className="panel fields fields-grid">
          <label className="field-full">
            Nombre
            <input name="name" value={form.name} onChange={handleChange} maxLength={150} autoComplete="off" required />
          </label>
          <label>
            Correo
            <input name="email" type="email" value={form.email} onChange={handleChange} maxLength={150} autoComplete="off" required />
          </label>
          <label>
            Teléfono
            <input name="phone" type="tel" value={form.phone} onChange={handleChange} maxLength={30} placeholder="Opcional" autoComplete="off" />
          </label>
          <label className="field-full">
            Contraseña
            <PasswordInput name="password" value={form.password} onChange={handleChange} minLength={8} autoComplete="new-password" required />
            <small>8 caracteres o más.</small>
          </label>
        </section>

        <fieldset className="panel roles">
          <legend>Rol</legend>
          {ROLES.map((role) => (
            <label key={role.id} className="role">
              <input type="radio" name="role_id" value={role.id} checked={form.role_id === String(role.id)} onChange={handleChange} />
              <span>
                <strong>{role.label}</strong>
                {role.description}
              </span>
            </label>
          ))}
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Creando…' : 'Crear usuario'}
          </button>
        </fieldset>
      </form>
    </main>
  );
}

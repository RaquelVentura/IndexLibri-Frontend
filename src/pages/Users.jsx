import { useEffect, useState } from 'react';
import http from '../api/http';
import Pagination from '../components/Pagination.jsx';
import usePaginatedList from '../hooks/usePaginatedList.js';

const EMPTY_FORM = { role_id: '', name: '', email: '', phone: '', password: '' };

export default function Users() {
  const { items: users, meta, setPage, reload: loadUsers } = usePaginatedList('/users');
  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    setRoles([
      { id: 1, name: 'administrador' },
      { id: 2, name: 'encargado' },
      { id: 3, name: 'cliente' },
    ]);
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await http.post('/users', form);
    setForm(EMPTY_FORM);
    setShowForm(false);
    loadUsers();
  }

  async function handleDeactivate(userId) {
    await http.delete(`/users/${userId}`);
    loadUsers();
  }

  return (
    <div className="page">
      <h1>Usuarios</h1>
      <button onClick={() => setShowForm(!showForm)}>{showForm ? 'Cancelar' : 'Nuevo usuario'}</button>

      {showForm && (
        <form onSubmit={handleSubmit} className="user-form">
          <select name="role_id" value={form.role_id} onChange={handleChange} required>
            <option value="">Selecciona rol</option>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
          <input name="name" placeholder="Nombre" value={form.name} onChange={handleChange} required />
          <input
            name="email"
            type="email"
            placeholder="Correo"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input name="phone" placeholder="Teléfono" value={form.phone} onChange={handleChange} />
          <input
            name="password"
            type="password"
            placeholder="Contraseña"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Guardar</button>
        </form>
      )}

      <table className="user-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Rol</th>
            <th>Activo</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.active ? 'Sí' : 'No'}</td>
              <td>
                {user.active && <button onClick={() => handleDeactivate(user.id)}>Desactivar</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination meta={meta} onChange={setPage} />
    </div>
  );
}

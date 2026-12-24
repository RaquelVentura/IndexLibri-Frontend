import { useState } from 'react';
import { Link } from 'react-router-dom';
import http from '../api/http';
import { initials, roleLabel } from '../api/roles.js';
import { useAuth } from '../context/AuthContext.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Icon from '../components/Icon.jsx';
import Pagination from '../components/Pagination.jsx';
import usePaginatedList from '../hooks/usePaginatedList.js';

export default function Users() {
  const { user: me } = useAuth();
  const { items: users, meta, error, setPage, reload } = usePaginatedList('/users');
  const [deactivating, setDeactivating] = useState(null);

  async function handleDeactivate() {
    await http.delete(`/users/${deactivating.id}`);
    reload();
  }

  return (
    <main className="page">
      <div className="heading">
        <h1>Usuarios</h1>
        <Link className="btn btn-primary push" to="/usuarios/nuevo">
          <Icon name="mas" />
          Nuevo usuario
        </Link>
      </div>
      {error && <p className="alert alert-error" role="alert">{error}</p>}

      {users.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Rol</th>
              <th>Estado</th>
              <th><span className="visually-hidden">Acciones</span></th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td className="cell-main">
                  <span className="line">
                    <span className={`avatar ${user.active ? '' : 'avatar-off'}`} aria-hidden="true">{initials(user.name)}</span>
                    <span>
                      <strong>{user.name}</strong>
                      <small>{user.email}</small>
                    </span>
                  </span>
                </td>
                <td>{roleLabel(user.role)}</td>
                <td><span className={`mark ${user.active ? '' : 'mark-muted'}`}>{user.active ? 'Activo' : 'Inactivo'}</span></td>
                <td>
                  <div className="row-actions">
                    {user.id === me.id && <span className="muted">Tu cuenta</span>}
                    {user.active && user.id !== me.id && (
                      <button type="button" className="btn btn-outline-danger btn-small" onClick={() => setDeactivating(user)}>
                        Desactivar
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

      {deactivating && (
        <ConfirmDialog
          title={`¿Desactivar a ${deactivating.name}?`}
          action="Desactivar"
          onConfirm={handleDeactivate}
          onClose={() => setDeactivating(null)}
        >
          Ya no podrá entrar a la biblioteca. Sus préstamos se conservan.
        </ConfirmDialog>
      )}
    </main>
  );
}

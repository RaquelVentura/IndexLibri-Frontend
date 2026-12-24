import { Link, NavLink, useNavigate } from 'react-router-dom';
import { initials, roleLabel } from '../api/roles.js';
import { useAuth } from '../context/AuthContext.jsx';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';
import PendingCount from './PendingCount.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return null;
  }

  async function handleLogout() {
    await logout().catch(() => {});
    navigate('/login');
  }

  const links = [
    ['/', 'Libros', 'libros'],
    ['/prestamos', user.role === 'cliente' ? 'Mis préstamos' : 'Préstamos', 'prestamos'],
    ...(user.role === 'administrador' ? [['/usuarios', 'Usuarios', 'usuarios']] : []),
  ];

  return (
    <header className="topbar">
      <Link to="/" state={{ home: true }} aria-label="IndexLibri, inicio">
        <Logo />
      </Link>
      <nav className="nav" aria-label="Principal">
        {links.map(([to, label, icon]) => (
          <NavLink key={to} to={to} state={{ home: true }} end={to === '/'}>
            <Icon name={icon} />
            {label}
            {to === '/prestamos' && <PendingCount />}
          </NavLink>
        ))}
      </nav>
      <details className="account">
        <summary aria-label={`Cuenta de ${user.name}`}>{initials(user.name)}</summary>
        <div>
          <strong>{user.name}</strong>
          <small>{roleLabel(user.role)}</small>
          <button type="button" className="btn btn-line btn-small" onClick={handleLogout}>
            Salir
          </button>
        </div>
      </details>
    </header>
  );
}

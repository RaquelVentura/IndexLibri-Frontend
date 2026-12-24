import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  if (!user) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">IndexLibri</div>
      <div className="navbar-links">
        <Link to="/">Libros</Link>
        <Link to="/prestamos">Préstamos</Link>
        {user.role === 'administrador' && <Link to="/usuarios">Usuarios</Link>}
        <span className="navbar-user">
          {user.name} ({user.role})
        </span>
        <button onClick={handleLogout}>Salir</button>
      </div>
    </nav>
  );
}

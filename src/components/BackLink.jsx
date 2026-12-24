import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from './Icon.jsx';

// Vuelve a la lista tal como estaba, con su búsqueda y su página
export default function BackLink({ to, children }) {
  const navigate = useNavigate();
  const { key } = useLocation();

  function handleClick(event) {
    if (key !== 'default') {
      event.preventDefault();
      navigate(-1);
    }
  }

  return (
    <Link to={to} className="back" onClick={handleClick}>
      <Icon name="volver" />
      {children}
    </Link>
  );
}

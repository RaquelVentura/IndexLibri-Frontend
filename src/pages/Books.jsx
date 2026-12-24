import { useAuth } from '../context/AuthContext.jsx';
import Catalog from './Catalog.jsx';
import ManageBooks from './ManageBooks.jsx';

export default function Books() {
  const { user } = useAuth();
  return user.role === 'cliente' ? <Catalog /> : <ManageBooks />;
}

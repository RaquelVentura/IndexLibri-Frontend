import { useAuth } from '../context/AuthContext.jsx';
import ManageLoans from './ManageLoans.jsx';
import MyLoans from './MyLoans.jsx';

export default function Loans() {
  const { user } = useAuth();
  return user.role === 'cliente' ? <MyLoans /> : <ManageLoans />;
}

import { Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import Sprite from './components/Sprite.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import BookDetail from './pages/BookDetail.jsx';
import BookEditor from './pages/BookEditor.jsx';
import Books from './pages/Books.jsx';
import Loans from './pages/Loans.jsx';
import Login from './pages/Login.jsx';
import NewUser from './pages/NewUser.jsx';
import Users from './pages/Users.jsx';

const STAFF = ['administrador', 'encargado'];
const ADMIN = ['administrador'];

const PAGES = [
  { path: '/', page: <Books /> },
  { path: '/libros/nuevo', page: <BookEditor key="nuevo" />, roles: STAFF },
  { path: '/libros/:id', page: <BookDetail /> },
  { path: '/libros/:id/editar', page: <BookEditor key="editar" />, roles: STAFF },
  { path: '/prestamos', page: <Loans /> },
  { path: '/usuarios', page: <Users />, roles: ADMIN },
  { path: '/usuarios/nuevo', page: <NewUser />, roles: ADMIN },
];

export default function App() {
  return (
    <>
      <Sprite />
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        {PAGES.map(({ path, page, roles }) => (
          <Route key={path} path={path} element={<ProtectedRoute roles={roles}>{page}</ProtectedRoute>} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}

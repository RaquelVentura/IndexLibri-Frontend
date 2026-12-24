import { createContext, useContext, useEffect, useState } from 'react';
import http from '../api/http';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('indexlibri_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('indexlibri_token');
    if (!token) {
      setLoading(false);
      return;
    }
    http
      .get('/me')
      .then(({ data }) => {
        setUser(data.data ?? data);
        localStorage.setItem('indexlibri_user', JSON.stringify(data.data ?? data));
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(email, password) {
    const { data } = await http.post('/login', { email, password });
    localStorage.setItem('indexlibri_token', data.token);
    localStorage.setItem('indexlibri_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }

  async function logout() {
    try {
      await http.post('/logout');
    } finally {
      localStorage.removeItem('indexlibri_token');
      localStorage.removeItem('indexlibri_user');
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

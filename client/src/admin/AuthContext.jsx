import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../utils/api.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expired, setExpired] = useState(false);

  // who am I? (the browser sends the httpOnly cookie automatically)
  useEffect(() => {
    let alive = true;
    api.me()
      .then((d) => alive && setUser(d.user))
      .catch(() => {})
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, []);

  // any admin API call that gets a 401 signs the admin out
  useEffect(() => {
    const onUnauthorized = () => { setUser(null); setExpired(true); };
    window.addEventListener('grolane:unauthorized', onUnauthorized);
    return () => window.removeEventListener('grolane:unauthorized', onUnauthorized);
  }, []);

  const login = async (email, password) => {
    const d = await api.login(email, password);
    setUser(d.user);
    setExpired(false);
    return d.user;
  };

  const logout = async () => {
    try { await api.logout(); } catch { /* cookie is cleared server-side; sign out locally regardless */ }
    setUser(null);
    setExpired(false);
  };

  return <AuthContext.Provider value={{ user, loading, expired, login, logout }}>{children}</AuthContext.Provider>;
}
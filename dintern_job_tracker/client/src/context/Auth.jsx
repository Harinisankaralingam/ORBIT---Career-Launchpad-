import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined);
  useEffect(() => { api.get('/auth/me').then(r => setUser(r.data)).catch(() => setUser(null)); }, []);
  return <Ctx.Provider value={{ user, setUser }}>{children}</Ctx.Provider>;
}

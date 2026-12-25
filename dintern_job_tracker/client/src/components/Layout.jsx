import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Briefcase, PlusCircle, Mic, BarChart3, User, Settings, LogOut, Menu, Orbit } from 'lucide-react';
import api, { message } from '../services/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/Auth';
const links = [['/', 'Dashboard', LayoutDashboard], ['/applications', 'My Applications', Briefcase], ['/add', 'Add Application', PlusCircle], ['/interviews', 'Interview Tracker', Mic], ['/analytics', 'Analytics', BarChart3], ['/profile', 'Profile', User], ['/settings', 'Settings', Settings]];
export default function Layout() {
  const [open, setOpen] = useState(false);
  const { setUser } = useAuth();
  const { pathname } = useLocation();
  const logout = () => api.post('/auth/logout').then(() => setUser(null)).catch(e => toast.error(message(e)));
  return <div className="shell">
    <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><Menu /></button>
    <nav className={open ? 'side open' : 'side'}>
      <h2 className="logo"><Orbit /> ORBIT</h2>
      {links.map(([to, label, Icon]) => <NavLink key={to} to={to} end onClick={() => setOpen(false)}><Icon size={18} />{label}</NavLink>)}
      <button className="ghost" onClick={logout}><LogOut size={18} />Logout</button>
    </nav>
    <main key={pathname}><Outlet /></main>
  </div>;
}

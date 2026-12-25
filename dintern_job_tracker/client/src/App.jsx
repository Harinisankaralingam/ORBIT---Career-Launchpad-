import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/Auth';
import Layout from './components/Layout';
import Nova from './components/Nova';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';
import ApplicationForm from './pages/ApplicationForm';
import Detail from './pages/Detail';
import Analytics from './pages/Analytics';
import { Profile, Settings } from './pages/Account';
export default function App() {
  const { user } = useAuth();
  if (user === undefined) return <Nova pose="loading" text="Preparing launch…" />;
  if (!user) return <Routes><Route path="/signup" element={<AuthPage signup />} /><Route path="/login" element={<AuthPage />} /><Route path="*" element={<Navigate to="/login" />} /></Routes>;
  return <Routes><Route element={<Layout />}>
    <Route path="/" element={<Dashboard />} />
    <Route path="/applications" element={<Applications key="all" />} />
    <Route path="/interviews" element={<Applications key="iv" interviews />} />
    <Route path="/applications/:id" element={<Detail />} />
    <Route path="/add" element={<ApplicationForm key="new" />} />
    <Route path="/edit/:id" element={<ApplicationForm key="edit" />} />
    <Route path="/analytics" element={<Analytics />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/settings" element={<Settings />} />
    <Route path="*" element={<Navigate to="/" />} />
  </Route></Routes>;
}

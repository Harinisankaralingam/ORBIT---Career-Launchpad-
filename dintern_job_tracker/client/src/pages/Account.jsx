import toast from 'react-hot-toast';
import api, { message } from '../services/api';
import useFetch from '../hooks/useFetch';
import State from '../components/State';
import { useAuth } from '../context/Auth';
import { day } from '../utils/constants';
export function Profile() {
  const { setUser } = useAuth();
  const { data: u, loading, error } = useFetch('/auth/me');
  if (!u) return <State loading={loading} error={error} />;
  const save = e => { e.preventDefault(); api.put('/auth/me', { name: e.target.name.value }).then(r => { setUser(r.data); toast.success('Profile saved'); }).catch(x => toast.error(message(x))); };
  return <><h1>Profile</h1><form className="panel" onSubmit={save}>
    <p>{u.email}<br />Member since {day(u.createdAt)}<br />{u.total} applications</p>
    <label>Full name<input name="name" defaultValue={u.name} required /></label><button>Save profile</button>
  </form></>;
}
export function Settings() {
  const { setUser } = useAuth();
  return <><h1>Settings</h1><section className="panel"><p>Your session lasts 7 days and is kept in a secure, script-proof cookie.</p>
    <button onClick={() => api.post('/auth/logout').then(() => setUser(null)).catch(e => toast.error(message(e)))}>Log out of this browser</button></section></>;
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { message } from '../services/api';
import { useAuth } from '../context/Auth';
import Nova from '../components/Nova';
export default function AuthPage({ signup }) {
  const { setUser } = useAuth();
  const go = useNavigate();
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    if (signup && d.password !== d.confirm) return toast.error('Passwords do not match');
    setBusy(true);
    try { const r = await api.post(`/auth/${signup ? 'register' : 'login'}`, d); go('/'); setUser(r.data); }
    catch (err) { toast.error(message(err)); setBusy(false); }
  }
  const field = (name, label, type) => <label>{label}<input name={name} type={type} required minLength={signup && type === 'password' ? 8 : undefined} /></label>;
  return <div className="auth">
    <section><h1>ORBIT</h1><p>Your next opportunity is closer than you think.</p><Nova size={320} /></section>
    <form key={String(signup)} className="panel" onSubmit={submit}>
      <h2>{signup ? 'Create your account' : 'Log in'}</h2>
      {signup && field('name', 'Full name', 'text')}
      {field('email', 'Email address', 'email')}
      {field('password', signup ? 'Password (8+ characters, letter and number)' : 'Password', 'password')}
      {signup && field('confirm', 'Confirm password', 'password')}
      <button disabled={busy}>{signup ? 'Sign up' : 'Log in'}</button>
      <Link to={signup ? '/login' : '/signup'}>{signup ? 'I already have an account' : 'Create an account'}</Link>
    </form>
  </div>;
}

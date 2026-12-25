import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import State from '../components/State';
import Nova from '../components/Nova';
import { useAuth } from '../context/Auth';
export default function Dashboard() {
  const { user } = useAuth();
  const { data: s, loading, error } = useFetch('/applications/stats');
  if (!s) return <State loading={loading} error={error} />;
  const count = i => s.byStatus[i].value;
  return <>
    <header className="panel hero"><div><h1>Welcome back, {user.name}!</h1><p>Your career journey is moving forward. Keep going!</p><Link className="btn" to="/add">Add application</Link></div><Nova pose={s.offers ? 'success' : 'welcome'} /></header>
    <div className="grid">{[['Total applications', s.total], ['Applied', count(0)], ['Interviews', count(2)], ['Offers received', s.offers]].map(([l, v]) => <div className="panel stat" key={l}><b>{v}</b>{l}</div>)}</div>
    <section className="panel"><h2>Career progress</h2>
      {s.total ? [['Reached interview', s.interviewRate], ['Received an offer', s.successRate]].map(([l, v]) => <label key={l}>{l}: {v}%<progress max="100" value={v} /></label>)
        : <Nova pose="empty" text="No applications yet. Add your first one to start tracking." />}
    </section>
  </>;
}

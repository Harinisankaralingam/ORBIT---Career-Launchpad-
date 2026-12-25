import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { message } from '../services/api';
import useFetch from '../hooks/useFetch';
import State from '../components/State';
import Nova from '../components/Nova';
import { day } from '../utils/constants';
export default function Detail() {
  const { id } = useParams(), go = useNavigate();
  const [confirm, setConfirm] = useState(false);
  const { data: a, loading, error } = useFetch(`/applications/${id}`);
  if (!a) return <State loading={loading} error={error} />;
  const remove = () => api.delete(`/applications/${id}`).then(() => { toast.success('Application deleted'); go('/applications'); }).catch(e => toast.error(message(e)));
  return <section className="panel">
    <Nova size={130} pose={a.status === 'Offer Received' ? 'success' : a.status === 'Interview' ? 'interview' : 'application'} />
    <h1>{a.companyName}</h1><h3>{a.jobRole}</h3>
    <p>{a.status}, {a.jobType}, {a.location || 'Location not set'}<br />Applied {day(a.applicationDate)}{a.interviewDate && <><br />Interview {day(a.interviewDate)}</>}</p>
    {a.applicationLink && <p><a href={a.applicationLink} target="_blank" rel="noreferrer">Open application link</a></p>}
    <p className="notes">{a.notes}</p>
    <h3>Timeline</h3><ol>{a.history.map((h, i) => <li key={i}>{h.status}, {day(h.at)}</li>)}</ol>
    <Link className="btn" to={`/edit/${id}`}>Edit</Link> <button className="ghost" onClick={() => setConfirm(true)}>Delete</button>
    {confirm && <div className="modal" role="dialog" aria-modal="true" onKeyDown={e => e.key === 'Escape' && setConfirm(false)}><div className="panel"><p>Delete this application? This cannot be undone.</p><button onClick={remove}>Delete application</button> <button autoFocus className="ghost" onClick={() => setConfirm(false)}>Keep it</button></div></div>}
  </section>;
}

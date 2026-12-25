import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { message } from '../services/api';
import useFetch from '../hooks/useFetch';
import State from '../components/State';
import Nova from '../components/Nova';
import { STATUSES, TYPES } from '../utils/constants';
function Form({ id, a }) {
  const go = useNavigate();
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true);
    const d = Object.fromEntries(new FormData(e.target));
    try {
      const r = await (id ? api.put(`/applications/${id}`, d) : api.post('/applications', d));
      toast.success(id ? 'Changes saved' : 'Application added'); go(`/applications/${r.data._id}`);
    } catch (err) { toast.error(message(err)); setBusy(false); }
  }
  const input = (name, label, type = 'text', required) => <label>{label}<input name={name} type={type} required={required} defaultValue={type === 'date' ? a[name]?.slice(0, 10) : a[name]} /></label>;
  const select = (name, label, list, def) => <label>{label}<select name={name} defaultValue={a[name] || def}>{list.map(o => <option key={o}>{o}</option>)}</select></label>;
  return <form className="panel form" onSubmit={submit}>
    {input('companyName', 'Company name', 'text', true)}{input('jobRole', 'Job role', 'text', true)}
    {input('applicationDate', 'Application date', 'date', true)}{input('interviewDate', 'Interview date (optional)', 'date')}
    {select('status', 'Status', STATUSES, 'Applied')}{select('jobType', 'Job type', TYPES, 'Internship')}
    {input('location', 'Job location')}{input('applicationLink', 'Company website or application link', 'url')}
    <label className="wide">Notes<textarea name="notes" rows="4" defaultValue={a.notes} /></label>
    <button disabled={busy}>{id ? 'Save changes' : 'Add application'}</button>
  </form>;
}
export default function ApplicationForm() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(id ? `/applications/${id}` : '/auth/me');
  if (!data) return <State loading={loading} error={error} />;
  return <><h1>{id ? 'Edit application' : 'Add application'}</h1><Nova pose="application" size={110} /><Form id={id} a={id ? data : {}} /></>;
}

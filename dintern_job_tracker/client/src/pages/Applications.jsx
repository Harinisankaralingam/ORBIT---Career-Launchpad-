import { useState } from 'react';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import State from '../components/State';
import Nova from '../components/Nova';
import { STATUSES, TYPES, COLORS, day } from '../utils/constants';
const blank = { search: '', status: '', jobType: '', sort: 'newest' };
export default function Applications({ interviews }) {
  const initial = { ...blank, status: interviews ? 'Interview' : '' };
  const [f, setF] = useState(initial);
  const { data, loading, error } = useFetch(`/applications?${new URLSearchParams(f)}`);
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const options = list => list.map(o => <option key={o}>{o}</option>);
  return <>
    <h1>{interviews ? 'Interview tracker' : 'My applications'}</h1>
    {interviews && <p>Open an application to record interview notes, set a date or change its status.</p>}
    <div className="filters">
      <input aria-label="Search" placeholder="Search company or role" value={f.search} onChange={set('search')} />
      {!interviews && <select aria-label="Status" value={f.status} onChange={set('status')}><option value="">All statuses</option>{options(STATUSES)}</select>}
      <select aria-label="Job type" value={f.jobType} onChange={set('jobType')}><option value="">All job types</option>{options(TYPES)}</select>
      <select aria-label="Sort" value={f.sort} onChange={set('sort')}><option value="newest">Newest</option><option value="oldest">Oldest</option><option value="company">Company name</option><option value="updated">Recently updated</option></select>
      <button className="ghost" onClick={() => setF(initial)}>Clear filters</button>
    </div>
    {!data ? <State loading={loading} error={error} /> : !data.length ? <Nova pose={interviews ? 'interview' : 'empty'} text="Nothing here yet. Add an application or clear your filters." /> :
      <div className="grid">{data.map(a => <Link className="panel card" to={`/applications/${a._id}`} key={a._id}>
        <span className="badge" style={{ color: COLORS[STATUSES.indexOf(a.status)] }}>{a.status}</span>
        <h3>{a.companyName}</h3><p>{a.jobRole}</p>
        <small>{a.jobType}, {a.location || 'Location not set'}<br />Applied {day(a.applicationDate)}{a.interviewDate && <><br />Interview {day(a.interviewDate)}</>}</small>
      </Link>)}</div>}
  </>;
}

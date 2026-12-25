import { ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import useFetch from '../hooks/useFetch';
import State from '../components/State';
import Nova from '../components/Nova';
import { COLORS } from '../utils/constants';
const tip = <Tooltip contentStyle={{ background: '#101116', border: '1px solid #333' }} />;
const Chart = ({ title, children }) => <section className="panel"><h2>{title}</h2><ResponsiveContainer height={280}>{children}</ResponsiveContainer></section>;
const cells = list => list.map((_, i) => <Cell key={i} fill={COLORS[i]} />);
export default function Analytics() {
  const { data: s, loading, error } = useFetch('/applications/stats');
  if (!s) return <State loading={loading} error={error} />;
  return <><h1>Analytics</h1>
    <div className="grid">{[['Total', s.total], ['Success rate', s.successRate + '%'], ['Interview conversion', s.interviewRate + '%'], ['Offers', s.offers], ['Rejected', s.rejected]].map(([l, v]) => <div className="panel stat" key={l}><b>{v}</b>{l}</div>)}</div>
    {!s.total ? <Nova pose="empty" text="Charts appear after you add an application." /> : <><Nova pose="progress" size={130} /><div className="charts">
      <Chart title="Status distribution"><PieChart><Pie data={s.byStatus} dataKey="value" innerRadius={60} outerRadius={95}>{cells(s.byStatus)}</Pie>{tip}<Legend /></PieChart></Chart>
      <Chart title="Monthly applications"><LineChart data={s.monthly}><XAxis dataKey="month" /><YAxis allowDecimals={false} />{tip}<Line dataKey="count" stroke="#C5F45B" strokeWidth={3} /></LineChart></Chart>
      <Chart title="Status comparison"><BarChart data={s.byStatus}><XAxis dataKey="name" tick={{ fontSize: 11 }} /><YAxis allowDecimals={false} />{tip}<Bar dataKey="value">{cells(s.byStatus)}</Bar></BarChart></Chart>
    </div></>}
  </>;
}

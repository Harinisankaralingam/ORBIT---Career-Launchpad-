import Application, { STATUSES } from '../models/Application.js';
import fail from '../utils/fail.js';
const FIELDS = ['companyName', 'jobRole', 'applicationDate', 'status', 'jobType', 'location', 'applicationLink', 'notes', 'interviewDate'];
// Only whitelisted fields are copied, so a client can never set userId.
const pick = body => Object.fromEntries(FIELDS.filter(f => body?.[f] !== undefined).map(f => [f, f === 'interviewDate' && !body[f] ? null : body[f]]));
const own = async req => await Application.findOne({ _id: req.params.id, userId: req.userId }) ?? fail(404, 'Application not found');
const SORTS = { newest: { applicationDate: -1 }, oldest: { applicationDate: 1 }, company: { companyName: 1 }, updated: { updatedAt: -1 } };
export async function list(req, res) {
  const { status, jobType, search, sort } = req.query;
  const q = { userId: req.userId };
  if (status) q.status = String(status);
  if (jobType) q.jobType = String(jobType);
  if (search) {
    const re = new RegExp(String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    q.$or = [{ companyName: re }, { jobRole: re }];
  }
  res.json(await Application.find(q).collation({ locale: 'en' }).sort(SORTS[sort] ?? SORTS.newest));
}
export const get = async (req, res) => res.json(await own(req));
export async function create(req, res) {
  const data = pick(req.body);
  res.status(201).json(await Application.create({ ...data, userId: req.userId, history: [{ status: data.status || 'Applied', at: new Date() }] }));
}
export async function update(req, res) {
  const doc = await own(req), before = doc.status;
  doc.set(pick(req.body));
  if (doc.status !== before) doc.history.push({ status: doc.status, at: new Date() });
  res.json(await doc.save());
}
export async function remove(req, res) {
  await (await own(req)).deleteOne();
  res.json({ message: 'Deleted' });
}
export async function stats(req, res) {
  const apps = await Application.find({ userId: req.userId }).lean();
  const total = apps.length;
  const byStatus = STATUSES.map(name => ({ name, value: apps.filter(a => a.status === name).length }));
  const months = {};
  for (const a of apps) { const m = a.applicationDate.toISOString().slice(0, 7); months[m] = (months[m] || 0) + 1; }
  const interviewed = apps.filter(a => a.history.some(h => ['Interview', 'Offer Received'].includes(h.status))).length;
  const pct = n => total ? Math.round(n / total * 100) : 0;
  const offers = byStatus[3].value;
  res.json({ total, byStatus, offers, rejected: byStatus[4].value, successRate: pct(offers), interviewRate: pct(interviewed),
    monthly: Object.keys(months).sort().map(month => ({ month, count: months[month] })) });
}

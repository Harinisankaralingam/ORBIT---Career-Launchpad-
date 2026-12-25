// Start the API first, then: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
const base = 'http://localhost:5000/api';
const call = (path, method = 'GET', body, cookie = '') => fetch(base + path, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
const signup = async n => {
  const res = await call('/auth/register', 'POST', { name: n, email: `${n}${Date.now()}@test.dev`, password: 'Passw0rd!' });
  assert.equal(res.status, 201);
  assert.equal((await res.clone().json()).password, undefined);
  return res.headers.get('set-cookie').split(';')[0];
};
test('auth, CRUD and ownership', async () => {
  assert.equal((await call('/applications')).status, 401);
  const a = await signup('alice'), b = await signup('bob');
  const made = await call('/applications', 'POST', { companyName: 'Acme', jobRole: 'Intern', applicationDate: '2026-12-01' }, a);
  assert.equal(made.status, 201);
  const id = (await made.json())._id;
  for (const m of ['GET', 'PUT', 'DELETE']) assert.equal((await call(`/applications/${id}`, m, m === 'PUT' ? { notes: 'x' } : undefined, b)).status, 404);
  assert.equal((await (await call('/applications', 'GET', undefined, b)).json()).length, 0);
  assert.equal((await call(`/applications/${id}`, 'PUT', { status: 'Interview' }, a)).status, 200);
  assert.equal((await (await call('/applications/stats', 'GET', undefined, a)).json()).interviewRate, 100);
  assert.equal((await (await call('/applications?search=acm&sort=company', 'GET', undefined, a)).json()).length, 1);
  assert.equal((await call(`/applications/${id}`, 'DELETE', undefined, a)).status, 200);
  assert.equal((await call('/auth/login', 'POST', { email: 'no@test.dev', password: 'wrong' })).status, 401);
});

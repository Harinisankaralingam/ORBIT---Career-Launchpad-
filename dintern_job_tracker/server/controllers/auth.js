import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Application from '../models/Application.js';
import fail from '../utils/fail.js';
const cookie = () => ({ httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' });
const safe = u => ({ id: u._id, name: u.name, email: u.email, createdAt: u.createdAt });
const send = (res, user, status = 200) => res
  .cookie('token', jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' }), { ...cookie(), maxAge: 6048e5 })
  .status(status).json(safe(user));
export async function register(req, res) {
  const { name, email, password } = req.body ?? {};
  if (![name, email, password].every(v => typeof v === 'string' && v.trim())) fail(400, 'All fields are required');
  if (!/^(?=.*[A-Za-z])(?=.*\d).{8,72}$/.test(password)) fail(400, 'Password needs 8+ characters with a letter and a number');
  send(res, await User.create({ name, email, password: await bcrypt.hash(password, 12) }), 201);
}
export async function login(req, res) {
  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || typeof password !== 'string') fail(400, 'Email and password are required');
  const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) fail(401, 'Invalid email or password');
  send(res, user);
}
export async function me(req, res) {
  const user = await User.findById(req.userId) ?? fail(401, 'Please log in');
  res.json({ ...safe(user), total: await Application.countDocuments({ userId: req.userId }) });
}
export async function update(req, res) {
  const name = String(req.body?.name ?? '').trim() || fail(400, 'Name is required');
  res.json(safe(await User.findByIdAndUpdate(req.userId, { name }, { new: true, runValidators: true })));
}
export const logout = (req, res) => res.clearCookie('token', cookie()).json({ message: 'Logged out' });

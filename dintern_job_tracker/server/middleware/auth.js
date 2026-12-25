import jwt from 'jsonwebtoken';
import fail from '../utils/fail.js';
export default (req, res, next) => {
  try { req.userId = jwt.verify(req.cookies.token, process.env.JWT_SECRET).id; } catch { fail(401, 'Please log in'); }
  next();
};

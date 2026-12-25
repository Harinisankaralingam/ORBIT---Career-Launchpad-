import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import auth from '../middleware/auth.js';
import * as c from '../controllers/auth.js';
const limit = rateLimit({ windowMs: 9e5, limit: 30, message: { message: 'Too many attempts, try again later' } });
export default Router().post('/register', limit, c.register).post('/login', limit, c.login)
  .get('/me', auth, c.me).put('/me', auth, c.update).post('/logout', c.logout);

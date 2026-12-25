import { Router } from 'express';
import auth from '../middleware/auth.js';
import * as c from '../controllers/applications.js';
const r = Router().use(auth);
r.get('/stats', c.stats);
r.route('/').get(c.list).post(c.create);
r.route('/:id').get(c.get).put(c.update).delete(c.remove);
export default r;

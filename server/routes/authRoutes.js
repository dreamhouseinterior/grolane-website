import { Router } from 'express';
import { login, logout, me } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { loginLimiter } from '../middleware/rateLimit.js';

const r = Router();
r.post('/login', loginLimiter, login);
r.post('/logout', logout);
r.get('/me', protect, me);
export default r;

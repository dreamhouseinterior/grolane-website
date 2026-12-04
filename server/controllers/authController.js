import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import AdminUser from '../models/AdminUser.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const UNITS = { s: 1000, m: 60000, h: 3600000, d: 86400000 };
const expiresIn = () => process.env.JWT_EXPIRES_IN || '1d';
// Cookie lifetime follows JWT_EXPIRES_IN (e.g. "12h", "7d") so both expire together.
const maxAgeMs = () => {
  const m = /^(\d+)([smhd])$/.exec(expiresIn());
  return m ? Number(m[1]) * UNITS[m[2]] : UNITS.d;
};
const cookieOpts = () => ({
  httpOnly: true,
  sameSite: 'strict', // also blocks cross-site request forgery
  secure: process.env.NODE_ENV === 'production',
  path: '/',
});

// Compared against when the email is unknown, so response time does not reveal valid emails.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 12);

const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });

export const login = asyncHandler(async (req, res) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!email || !password || password.length > 200) {
    return res.status(400).json({ message: 'Enter your email and password' });
  }

  const user = await AdminUser.findOne({ email }).select('+password');
  const ok = await bcrypt.compare(password, user ? user.password : DUMMY_HASH);
  if (!user || !ok) return res.status(401).json({ message: 'Incorrect email or password' });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: expiresIn() });
  res.cookie('token', token, { ...cookieOpts(), maxAge: maxAgeMs() });
  // The token lives only in the httpOnly cookie, never in the response body.
  res.json({ user: publicUser(user) });
});

export const logout = (req, res) => {
  res.clearCookie('token', cookieOpts());
  res.json({ message: 'Logged out' });
};

export const me = (req, res) => res.json({ user: publicUser(req.user) });
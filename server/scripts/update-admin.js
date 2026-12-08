// Changes an admin's email and/or password. Secrets come from environment variables, never from code.
//   CURRENT_EMAIL=old@x.com NEW_EMAIL=new@x.com NEW_PASSWORD='...' node scripts/update-admin.js
import 'dotenv/config';
import mongoose from 'mongoose';
import validator from 'validator';
import AdminUser from '../models/AdminUser.js';

const current = (process.env.CURRENT_EMAIL || '').trim().toLowerCase();
const newEmail = (process.env.NEW_EMAIL || '').trim().toLowerCase();
const newPassword = process.env.NEW_PASSWORD || '';

const fail = (msg) => { console.error(msg); process.exit(1); };
if (!current) fail('Set CURRENT_EMAIL to the existing admin email.');
if (!newEmail && !newPassword) fail('Set NEW_EMAIL and/or NEW_PASSWORD.');
if (newEmail && !validator.isEmail(newEmail)) fail('NEW_EMAIL is not a valid email address.');
if (newPassword && newPassword.length < 12) fail('NEW_PASSWORD must be at least 12 characters.');

await mongoose.connect(process.env.MONGO_URI);
const user = await AdminUser.findOne({ email: current });
if (!user) { await mongoose.disconnect(); fail(`No admin found with email ${current}`); }
if (newEmail) {
  if (await AdminUser.exists({ email: newEmail, _id: { $ne: user._id } })) { await mongoose.disconnect(); fail('That email is already used by another admin.'); }
  user.email = newEmail;
}
if (newPassword) user.password = newPassword; // hashed automatically on save
await user.save();
console.log(`Admin updated: ${user.email}${newPassword ? ' (password changed)' : ''}`);
await mongoose.disconnect();
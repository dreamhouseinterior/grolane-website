import 'dotenv/config';
import mongoose from 'mongoose';
import AdminUser from './models/AdminUser.js';

await mongoose.connect(process.env.MONGO_URI);
const email = process.env.ADMIN_EMAIL.toLowerCase();
if (await AdminUser.findOne({ email })) {
  console.log('Admin already exists:', email);
} else {
  await AdminUser.create({ name: process.env.ADMIN_NAME, email, password: process.env.ADMIN_PASSWORD, role: 'superadmin' });
  console.log('Superadmin created:', email);
}
await mongoose.disconnect();

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import enquiryRoutes from './routes/enquiryRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is not set. Refusing to start.');
  process.exit(1);
}
if (process.env.JWT_SECRET.length < 32) {
  console.warn('[security] JWT_SECRET is shorter than 32 characters. Please use a longer random value.');
}

const app = express();

// Behind Nginx: use the real visitor IP (needed for rate limiting) and detect HTTPS.
app.set('trust proxy', 1);

await connectDB();

app.use(helmet());
// The site calls the API on the same origin, so CORS is only needed if CLIENT_URL is set.
app.use(cors({ origin: process.env.CLIENT_URL ? [process.env.CLIENT_URL] : false, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

app.get('/api/health', (req, res) => res.json({ ok: true, name: 'Grolane API' }));
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/auth', authRoutes);

app.use(notFound);
app.use(errorHandler);

process.on('unhandledRejection', (reason) => console.error('[unhandledRejection]', reason));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Grolane API running on http://localhost:${PORT}`));
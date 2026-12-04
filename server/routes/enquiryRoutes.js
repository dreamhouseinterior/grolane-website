import { Router } from 'express';
import { createEnquiry, trackEnquiry, listEnquiries, getStats, updateEnquiry, exportCsv } from '../controllers/enquiryController.js';
import { protect } from '../middleware/auth.js';
import { enquiryLimiter, trackLimiter } from '../middleware/rateLimit.js';

const r = Router();

// public
r.post('/', enquiryLimiter, createEnquiry);
r.post('/track', trackLimiter, trackEnquiry);

// admin only (fixed paths must come before /:id)
r.get('/stats', protect, getStats);
r.get('/export/csv', protect, exportCsv);
r.get('/', protect, listEnquiries);
r.patch('/:id', protect, updateEnquiry);

export default r;
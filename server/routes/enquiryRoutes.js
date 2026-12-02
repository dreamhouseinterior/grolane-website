import { Router } from 'express';
import { createEnquiry, trackEnquiry, listEnquiries, updateEnquiry, exportCsv } from '../controllers/enquiryController.js';
import { protect } from '../middleware/auth.js';
import { enquiryLimiter, trackLimiter } from '../middleware/rateLimit.js';

const r = Router();
r.post('/', enquiryLimiter, createEnquiry);
r.post('/track', trackLimiter, trackEnquiry);

// admin
r.get('/', protect, listEnquiries);
r.get('/export/csv', protect, exportCsv);
r.patch('/:id', protect, updateEnquiry);
export default r;

import rateLimit from 'express-rate-limit';

export const enquiryLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: { message: 'Too many enquiries from this device. Please try again later.' },
});

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Too many login attempts. Try again in 15 minutes.' },
});

export const trackLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 30 });

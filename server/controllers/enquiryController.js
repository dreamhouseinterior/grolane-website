import validator from 'validator';
import Enquiry, { STATUSES } from '../models/Enquiry.js';
import sendEmail from '../utils/sendEmail.js';

const clean = (v = '') => validator.escape(String(v).trim());

// PUBLIC: create enquiry
export const createEnquiry = async (req, res) => {
  try {
    const b = req.body;
    if (b.website) return res.status(201).json({ enquiryId: 'GRL-OK' }); // honeypot: pretend success

    const errors = [];
    if (!b.name || b.name.trim().length < 2) errors.push('Name is required');
    if (!b.phone || !/^\+?[0-9\s-]{8,16}$/.test(b.phone)) errors.push('Enter a valid phone number');
    if (!b.email || !validator.isEmail(b.email)) errors.push('Enter a valid email');
    if (!b.projectType) errors.push('Choose what you want to build');
    if (!b.idea || b.idea.trim().length < 10) errors.push('Tell us a little more about your idea');
    if (b.consent !== true) errors.push('Please accept the Privacy Policy');
    if (errors.length) return res.status(400).json({ message: errors[0], errors });

    const enquiry = await Enquiry.create({
      name: clean(b.name),
      phone: clean(b.phone),
      email: String(b.email).trim().toLowerCase(),
      preferredLanguage: clean(b.preferredLanguage || 'English'),
      customLanguage: clean(b.customLanguage),
      projectType: clean(b.projectType),
      budget: clean(b.budget || 'Not decided yet'),
      idea: clean(b.idea),
      scopeSummary: clean(b.scopeSummary),
      consent: true,
    });

    sendEmail({
      subject: `New enquiry ${enquiry.enquiryId} - ${b.projectType}`,
      text: `${b.name} (${b.phone}, ${b.email})\nLanguage: ${b.preferredLanguage}\n\n${b.idea}`,
    });

    res.status(201).json({ enquiryId: enquiry.enquiryId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
};

// PUBLIC: status lookup (enquiryId + email must both match)
export const trackEnquiry = async (req, res) => {
  const { enquiryId, email } = req.body;
  if (!enquiryId || !email) return res.status(400).json({ message: 'Enter Reference ID and email' });
  const e = await Enquiry.findOne({
    enquiryId: String(enquiryId).trim().toUpperCase(),
    email: String(email).trim().toLowerCase(),
  }).select('enquiryId status createdAt updatedAt');
  if (!e) return res.status(404).json({ message: 'No enquiry found with these details' });
  res.json(e);
};

// ADMIN: list with search + filters
export const listEnquiries = async (req, res) => {
  const { q, status, projectType, preferredLanguage, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (status && STATUSES.includes(status)) filter.status = status;
  if (projectType) filter.projectType = projectType;
  if (preferredLanguage) filter.preferredLanguage = preferredLanguage;
  if (q) {
    const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: rx }, { phone: rx }, { email: rx }, { enquiryId: rx }];
  }
  const [items, total] = await Promise.all([
    Enquiry.find(filter).sort('-createdAt').skip((page - 1) * limit).limit(Number(limit)),
    Enquiry.countDocuments(filter),
  ]);
  res.json({ items, total, page: Number(page) });
};

// ADMIN: update status / follow-up / add note
export const updateEnquiry = async (req, res) => {
  const { status, followUpDate, note } = req.body;
  const e = await Enquiry.findById(req.params.id);
  if (!e) return res.status(404).json({ message: 'Not found' });
  if (status) {
    if (!STATUSES.includes(status)) return res.status(400).json({ message: 'Invalid status' });
    e.status = status;
  }
  if (followUpDate !== undefined) e.followUpDate = followUpDate || null;
  if (note) e.notes.push({ text: note, by: req.user.name });
  await e.save();
  res.json(e);
};

// ADMIN: CSV export
export const exportCsv = async (req, res) => {
  const rows = await Enquiry.find().sort('-createdAt');
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const header = ['enquiryId', 'name', 'phone', 'email', 'language', 'projectType', 'budget', 'status', 'createdAt'];
  const lines = rows.map((r) =>
    [r.enquiryId, r.name, r.phone, r.email, r.preferredLanguage, r.projectType, r.budget, r.status, r.createdAt.toISOString()].map(esc).join(',')
  );
  res.header('Content-Type', 'text/csv');
  res.attachment('grolane-enquiries.csv');
  res.send([header.join(','), ...lines].join('\n'));
};

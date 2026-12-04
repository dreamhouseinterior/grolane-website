import mongoose from 'mongoose';
import validator from 'validator';
import Enquiry, { STATUSES } from '../models/Enquiry.js';
import sendEmail from '../utils/sendEmail.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const clean = (v = '') => validator.escape(String(v).trim());
const CLOSED = ['Converted', 'Closed'];

/* ------------------------------------------------------------------ *
 * NOTE: the public form stores text HTML-escaped (e.g. D'Souza is saved
 * as D&#x27;Souza and "/" as &#x2F;). Admin output decodes those fields
 * again, and admin filters escape the search value the same way, so old
 * and new records both work and no stored data has to change.
 * ------------------------------------------------------------------ */
const ESCAPED_FIELDS = ['name', 'phone', 'preferredLanguage', 'customLanguage', 'projectType', 'budget', 'idea', 'scopeSummary'];

function toAdmin(doc) {
  const o = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  for (const k of ESCAPED_FIELDS) if (typeof o[k] === 'string') o[k] = validator.unescape(o[k]);
  delete o.__v;
  return o;
}

const str = (v, max = 100) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const int = (v, def, min, max) => {
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? Math.min(Math.max(n, min), max) : def;
};
const isoDay = /^\d{4}-\d{2}-\d{2}$/;
const IST = '+05:30';

/* ===================== PUBLIC (unchanged behaviour) ===================== */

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

export const trackEnquiry = asyncHandler(async (req, res) => {
  const enquiryId = str(req.body?.enquiryId, 30).toUpperCase();
  const email = str(req.body?.email, 200).toLowerCase();
  if (!enquiryId || !email) return res.status(400).json({ message: 'Enter Reference ID and email' });
  const e = await Enquiry.findOne({ enquiryId, email }).select('enquiryId status createdAt updatedAt');
  if (!e) return res.status(404).json({ message: 'No enquiry found with these details' });
  res.json(e);
});

/* ============================== ADMIN ============================== */

// One filter builder shared by the table, and the CSV export (so export = what you see).
function buildFilter(query) {
  const f = {};

  const status = str(query.status);
  if (STATUSES.includes(status)) f.status = status;

  const projectType = str(query.projectType, 60);
  if (projectType) f.projectType = validator.escape(projectType);

  const language = str(query.preferredLanguage, 40);
  if (language) f.preferredLanguage = validator.escape(language);

  const q = str(query.q, 80);
  if (q) {
    const rx = (s) => new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    const terms = [...new Set([q, validator.escape(q)])];
    f.$or = terms.flatMap((t) => ['name', 'phone', 'email', 'enquiryId'].map((k) => ({ [k]: rx(t) })));
  }

  const from = str(query.from, 10);
  const to = str(query.to, 10);
  const range = {};
  if (isoDay.test(from) && !isNaN(new Date(`${from}T00:00:00${IST}`))) range.$gte = new Date(`${from}T00:00:00${IST}`);
  if (isoDay.test(to) && !isNaN(new Date(`${to}T23:59:59.999${IST}`))) range.$lte = new Date(`${to}T23:59:59.999${IST}`);
  if (Object.keys(range).length) f.createdAt = range;

  if (str(query.followUp) === 'overdue') {
    f.followUpDate = { $lt: new Date() };
    if (!f.status) f.status = { $nin: CLOSED };
  }
  return f;
}

export const listEnquiries = asyncHandler(async (req, res) => {
  const filter = buildFilter(req.query);
  const limit = int(req.query.limit, 20, 1, 100);
  const total = await Enquiry.countDocuments(filter);
  const pages = Math.max(Math.ceil(total / limit), 1);
  const page = int(req.query.page, 1, 1, pages);
  const sort = req.query.sort === 'oldest' ? 'createdAt' : '-createdAt';

  const docs = await Enquiry.find(filter).sort(sort).skip((page - 1) * limit).limit(limit).lean();
  res.json({ items: docs.map(toAdmin), total, page, pages, limit });
});

export const getStats = asyncHandler(async (req, res) => {
  const now = new Date();
  const dayMs = 86400000;
  const weekAgo = new Date(now - 7 * dayMs);
  const fortnightAgo = new Date(now - 14 * dayMs);

  const [byStatusRaw, newThisWeek, overdueFollowUps, byTypeRaw, dailyRaw, recent] = await Promise.all([
    Enquiry.aggregate([{ $group: { _id: '$status', n: { $sum: 1 } } }]),
    Enquiry.countDocuments({ createdAt: { $gte: weekAgo } }),
    Enquiry.countDocuments({ followUpDate: { $lt: now }, status: { $nin: CLOSED } }),
    Enquiry.aggregate([{ $group: { _id: '$projectType', n: { $sum: 1 } } }, { $sort: { n: -1 } }, { $limit: 6 }]),
    Enquiry.aggregate([
      { $match: { createdAt: { $gte: fortnightAgo } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt', timezone: 'Asia/Kolkata' } }, n: { $sum: 1 } } },
    ]),
    Enquiry.find().sort('-createdAt').limit(5).select('enquiryId name projectType status createdAt').lean(),
  ]);

  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  byStatusRaw.forEach((r) => { if (r._id in byStatus) byStatus[r._id] = r.n; });
  const total = Object.values(byStatus).reduce((a, b) => a + b, 0);

  // last 14 days in India time, zero-filled
  const perDay = Object.fromEntries(dailyRaw.map((d) => [d._id, d.n]));
  const daily = Array.from({ length: 14 }, (_, i) => {
    const date = new Date(now.getTime() + 5.5 * 3600000 - (13 - i) * dayMs).toISOString().slice(0, 10);
    return { date, count: perDay[date] || 0 };
  });

  res.json({
    total,
    newThisWeek,
    overdueFollowUps,
    byStatus,
    byType: byTypeRaw.map((r) => ({ type: validator.unescape(r._id || ''), count: r.n })),
    daily,
    recent: recent.map(toAdmin),
  });
});

export const updateEnquiry = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid ID' });
  const e = await Enquiry.findById(req.params.id);
  if (!e) return res.status(404).json({ message: 'Enquiry not found' });

  const { status, followUpDate, note } = req.body || {};
  let changed = false;

  if (status !== undefined) {
    if (typeof status !== 'string' || !STATUSES.includes(status)) return res.status(400).json({ message: 'Invalid status' });
    e.status = status;
    changed = true;
  }

  if (followUpDate !== undefined) {
    if (followUpDate === null || followUpDate === '') {
      e.followUpDate = null;
    } else {
      const d = typeof followUpDate === 'string' ? new Date(followUpDate) : null;
      if (!d || isNaN(d)) return res.status(400).json({ message: 'Invalid follow-up date' });
      e.followUpDate = d;
    }
    changed = true;
  }

  if (note !== undefined) {
    const text = typeof note === 'string' ? note.trim() : '';
    if (!text || text.length > 1000) return res.status(400).json({ message: 'Note must be 1 to 1000 characters' });
    e.notes.push({ text, by: req.user.name });
    changed = true;
  }

  if (!changed) return res.status(400).json({ message: 'Nothing to update' });
  await e.save();
  res.json(toAdmin(e));
});

// Spreadsheet formula-injection guard: cells starting with = + - @ are prefixed with '
const cell = (v, isPhone = false) => {
  let s = v == null ? '' : String(v);
  const phoneOk = isPhone && /^\+[\d\s-]+$/.test(s);
  if (/^[=+\-@\t\r]/.test(s) && !phoneOk) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

export const exportCsv = asyncHandler(async (req, res) => {
  const docs = await Enquiry.find(buildFilter(req.query)).sort('-createdAt').limit(10000).lean();
  const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');

  const header = ['Enquiry ID', 'Received', 'Name', 'Phone', 'Email', 'Language', 'Project type', 'Budget', 'Status', 'Follow-up', 'Idea', 'Scope summary', 'Internal notes'];
  const lines = docs.map((raw) => {
    const r = toAdmin(raw);
    const language = r.preferredLanguage === 'Other' && r.customLanguage ? `Other: ${r.customLanguage}` : r.preferredLanguage;
    const notes = (r.notes || []).map((n) => `${n.by || 'Admin'}: ${n.text}`).join(' | ');
    return [r.enquiryId, day(r.createdAt), r.name, r.phone, r.email, language, r.projectType, r.budget, r.status, day(r.followUpDate), r.idea, r.scopeSummary, notes]
      .map((v, i) => cell(v, i === 3))
      .join(',');
  });

  // BOM so Excel opens Kannada / Tamil / Telugu / Hindi text correctly
  const csv = '\uFEFF' + [header.map((h) => cell(h)).join(','), ...lines].join('\r\n');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="grolane-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`);
  res.send(csv);
});
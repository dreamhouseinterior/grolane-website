import mongoose from 'mongoose';
import validator from 'validator';
import Enquiry, { STATUSES, PROJECT_TYPES, QUOTE_STATUSES } from '../models/Enquiry.js';
import sendEmail from '../utils/sendEmail.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const clean = (v = '') => validator.escape(String(v).trim());
const CLOSED = ['Converted', 'Closed'];
const EARLY = ['New', 'Contacted', 'Discussion', 'Requirement Gathering', 'Proposal Sent'];

/* ------------------------------------------------------------------ *
 * Older enquiries store text HTML-escaped (D'Souza -> D&#x27;Souza).
 * Admin and client output decodes those fields, and filters escape the
 * search value the same way, so old and new records both work.
 * Notes and quotation text are saved as typed (no escaping needed).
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
const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
const isoDay = /^\d{4}-\d{2}-\d{2}$/;
const IST = '+05:30';

function setStatus(e, s) {
  if (e.status === s) return;
  e.status = s;
  e.statusHistory.push({ status: s });
}

/* ===================== PUBLIC ===================== */

export const createEnquiry = async (req, res) => {
  try {
    const b = req.body;
    if (b.website) return res.status(201).json({ enquiryId: 'GRL-OK' }); // honeypot: pretend success

    // accepts a list (new form) or a single value (older form / scope builder)
    const asArray = (v) => (Array.isArray(v) ? v : typeof v === 'string' && v ? [v] : []);
    const rawTypes = asArray(b.projectTypes).length ? asArray(b.projectTypes) : asArray(b.projectType);
    const types = [...new Set(rawTypes.filter((t) => typeof t === 'string' && PROJECT_TYPES.includes(t)))];

    const errors = [];
    if (!b.name || b.name.trim().length < 2) errors.push('Name is required');
    if (!b.phone || !/^\+?[0-9\s-]{8,16}$/.test(b.phone)) errors.push('Enter a valid phone number');
    if (!b.email || !validator.isEmail(b.email)) errors.push('Enter a valid email');
    if (!types.length) errors.push('Choose what you want to build');
    if (!b.idea || b.idea.trim().length < 10) errors.push('Tell us a little more about your idea');
    if (b.consent !== true) errors.push('Please accept the Privacy Policy');
    if (errors.length) return res.status(400).json({ message: errors[0], errors });

    const enquiry = await Enquiry.create({
      name: clean(b.name),
      phone: clean(b.phone),
      email: String(b.email).trim().toLowerCase(),
      preferredLanguage: clean(b.preferredLanguage || 'English'),
      customLanguage: clean(b.customLanguage),
      projectType: types.join(', '),
      projectTypes: types,
      budget: clean(b.budget || 'Not decided yet'),
      idea: clean(b.idea),
      scopeSummary: clean(b.scopeSummary),
      consent: true,
    });

    sendEmail({
      subject: `New enquiry ${enquiry.enquiryId} - ${types.join(', ')}`,
      text: `${b.name} (${b.phone}, ${b.email})\nLanguage: ${b.preferredLanguage}\nWants: ${types.join(', ')}\n\n${b.idea}`,
    });

    res.status(201).json({ enquiryId: enquiry.enquiryId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
};

// Only what the client is meant to see. Internal notes, follow-up dates and
// draft quotations are never included.
function toClient(e) {
  const types = e.projectTypes?.length ? e.projectTypes : [validator.unescape(e.projectType || '')].filter(Boolean);
  const history = (e.statusHistory?.length ? e.statusHistory : [{ status: 'New', at: e.createdAt }]).map((h) => ({ status: h.status, at: h.at }));
  const updates = (e.notes || [])
    .filter((n) => n.visibility === 'client')
    .map((n) => ({ text: n.text, at: n.at }))
    .sort((a, b) => new Date(b.at) - new Date(a.at));
  const quotations = (e.quotations || [])
    .filter((q) => q.status !== 'Draft')
    .map((q) => ({
      id: String(q._id), number: q.number, title: q.title, status: q.status,
      items: (q.items || []).map((i) => ({ description: i.description, amount: i.amount })),
      subtotal: q.subtotal, discount: q.discount, gstPercent: q.gstPercent, gstAmount: q.gstAmount, total: q.total,
      validUntil: q.validUntil, timeline: q.timeline, paymentTerms: q.paymentTerms,
      inclusions: q.inclusions, exclusions: q.exclusions, message: q.message, sentAt: q.sentAt,
    }));

  const stamps = [e.createdAt, ...history.map((h) => h.at), ...updates.map((u) => u.at), ...quotations.map((q) => q.sentAt)].filter(Boolean).map((d) => new Date(d).getTime());

  return {
    enquiryId: e.enquiryId,
    name: validator.unescape(e.name || ''),
    status: e.status,
    createdAt: e.createdAt,
    lastUpdate: new Date(Math.max(...stamps)),
    projectTypes: types,
    preferredLanguage: validator.unescape(e.preferredLanguage || ''),
    history, updates, quotations,
  };
}

export const trackEnquiry = asyncHandler(async (req, res) => {
  const enquiryId = str(req.body?.enquiryId, 30).toUpperCase();
  const email = str(req.body?.email, 200).toLowerCase();
  if (!enquiryId || !email) return res.status(400).json({ message: 'Enter Reference ID and email' });
  const e = await Enquiry.findOne({ enquiryId, email }).lean();
  if (!e) return res.status(404).json({ message: 'No enquiry found with these details' });
  res.json(toClient(e));
});

/* ============================== ADMIN ============================== */

// One filter builder shared by the table and the CSV export (export = what you see).
function buildFilter(query) {
  const f = {};
  const and = [];

  const status = str(query.status);
  if (STATUSES.includes(status)) f.status = status;

  const projectType = str(query.projectType, 60);
  if (projectType) and.push({ $or: [{ projectTypes: projectType }, { projectType: validator.escape(projectType) }] });

  const language = str(query.preferredLanguage, 40);
  if (language) f.preferredLanguage = validator.escape(language);

  const q = str(query.q, 80);
  if (q) {
    const rx = (s) => new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    const terms = [...new Set([q, validator.escape(q)])];
    and.push({ $or: terms.flatMap((t) => ['name', 'phone', 'email', 'enquiryId'].map((k) => ({ [k]: rx(t) }))) });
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
  if (and.length) f.$and = and;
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
    // one enquiry can pick several types, so each type is counted
    Enquiry.aggregate([
      { $project: { types: { $cond: [{ $gt: [{ $size: { $ifNull: ['$projectTypes', []] } }, 0] }, '$projectTypes', [{ $ifNull: ['$projectType', 'Other'] }]] } } },
      { $unwind: '$types' },
      { $group: { _id: '$types', n: { $sum: 1 } } },
      { $sort: { n: -1 } },
      { $limit: 8 },
    ]),
    Enquiry.aggregate([
      { $match: { createdAt: { $gte: fortnightAgo } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt', timezone: 'Asia/Kolkata' } }, n: { $sum: 1 } } },
    ]),
    Enquiry.find().sort('-createdAt').limit(5).select('enquiryId name projectType status createdAt').lean(),
  ]);

  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  byStatusRaw.forEach((r) => { if (r._id in byStatus) byStatus[r._id] = r.n; });
  const total = Object.values(byStatus).reduce((a, b) => a + b, 0);

  const perDay = Object.fromEntries(dailyRaw.map((d) => [d._id, d.n]));
  const daily = Array.from({ length: 14 }, (_, i) => {
    const date = new Date(now.getTime() + 5.5 * 3600000 - (13 - i) * dayMs).toISOString().slice(0, 10);
    return { date, count: perDay[date] || 0 };
  });

  res.json({
    total, newThisWeek, overdueFollowUps, byStatus,
    byType: byTypeRaw.map((r) => ({ type: validator.unescape(r._id || ''), count: r.n })),
    daily,
    recent: recent.map(toAdmin),
  });
});

async function loadEnquiry(id, res) {
  if (!mongoose.isValidObjectId(id)) { res.status(400).json({ message: 'Invalid ID' }); return null; }
  const e = await Enquiry.findById(id);
  if (!e) { res.status(404).json({ message: 'Enquiry not found' }); return null; }
  return e;
}

export const updateEnquiry = asyncHandler(async (req, res) => {
  const e = await loadEnquiry(req.params.id, res);
  if (!e) return;

  const { status, followUpDate, note, noteVisibility } = req.body || {};
  let changed = false;

  if (status !== undefined) {
    if (typeof status !== 'string' || !STATUSES.includes(status)) return res.status(400).json({ message: 'Invalid status' });
    setStatus(e, status);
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
    e.notes.push({ text, by: req.user.name, visibility: noteVisibility === 'client' ? 'client' : 'internal' });
    changed = true;
  }

  if (!changed) return res.status(400).json({ message: 'Nothing to update' });
  await e.save();
  res.json(toAdmin(e));
});

/* ---------------------------- quotations ---------------------------- */

const money = (v) => {
  if (v === '' || v == null) return NaN;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 && n <= 1e9 ? round2(n) : NaN;
};

// Validates the form and calculates the totals on the server (never trusts the browser's maths)
function parseQuote(b = {}) {
  const items = [];
  for (const it of Array.isArray(b.items) ? b.items : []) {
    const description = str(it?.description, 200);
    const blankAmount = it?.amount === '' || it?.amount == null;
    if (!description && blankAmount) continue; // skip empty rows
    const amount = money(it?.amount);
    if (!description || Number.isNaN(amount)) return { error: 'Each line item needs a description and a valid amount' };
    items.push({ description, amount });
  }
  if (!items.length || items.length > 30) return { error: 'Add between 1 and 30 line items' };

  const discount = b.discount === '' || b.discount == null ? 0 : money(b.discount);
  if (Number.isNaN(discount)) return { error: 'Enter a valid discount' };
  const gstPercent = b.gstPercent === '' || b.gstPercent == null ? 0 : Number(b.gstPercent);
  if (!Number.isFinite(gstPercent) || gstPercent < 0 || gstPercent > 100) return { error: 'GST must be between 0 and 100' };

  const subtotal = round2(items.reduce((a, i) => a + i.amount, 0));
  if (discount > subtotal) return { error: 'Discount cannot be more than the subtotal' };
  const taxable = round2(subtotal - discount);
  const gstAmount = round2((taxable * gstPercent) / 100);
  const total = round2(taxable + gstAmount);

  let validUntil = null;
  if (b.validUntil) {
    const d = typeof b.validUntil === 'string' ? new Date(b.validUntil) : null;
    if (!d || isNaN(d)) return { error: 'Invalid "valid until" date' };
    validUntil = d;
  }

  return {
    data: {
      title: str(b.title, 120),
      status: QUOTE_STATUSES.includes(b.status) ? b.status : 'Draft',
      items, discount, gstPercent, subtotal, gstAmount, total, validUntil,
      timeline: str(b.timeline, 200),
      paymentTerms: str(b.paymentTerms, 1000),
      inclusions: str(b.inclusions, 2000),
      exclusions: str(b.exclusions, 2000),
      message: str(b.message, 2000),
    },
  };
}

// Keeps the enquiry status in step with the quotation
function quoteSideEffects(e, q) {
  if (q.status !== 'Draft' && !q.sentAt) q.sentAt = new Date();
  if (q.status === 'Sent' && EARLY.includes(e.status)) setStatus(e, 'Quotation Sent');
  if (q.status === 'Accepted' && !CLOSED.includes(e.status)) setStatus(e, 'Converted');
}

export const addQuotation = asyncHandler(async (req, res) => {
  const e = await loadEnquiry(req.params.id, res);
  if (!e) return;
  if (e.quotations.length >= 20) return res.status(400).json({ message: 'Maximum 20 quotations per enquiry' });
  const { data, error } = parseQuote(req.body);
  if (error) return res.status(400).json({ message: error });

  const last = Math.max(0, ...e.quotations.map((q) => parseInt(String(q.number).split('-').pop(), 10) || 0));
  e.quotations.push({ ...data, number: `QT-${e.enquiryId.replace(/^GRL-/, '')}-${String(last + 1).padStart(2, '0')}` });
  quoteSideEffects(e, e.quotations[e.quotations.length - 1]);
  await e.save();
  res.status(201).json(toAdmin(e));
});

export const updateQuotation = asyncHandler(async (req, res) => {
  const e = await loadEnquiry(req.params.id, res);
  if (!e) return;
  if (!mongoose.isValidObjectId(req.params.qid)) return res.status(400).json({ message: 'Invalid ID' });
  const q = e.quotations.id(req.params.qid);
  if (!q) return res.status(404).json({ message: 'Quotation not found' });
  const { data, error } = parseQuote(req.body);
  if (error) return res.status(400).json({ message: error });

  q.set(data);
  quoteSideEffects(e, q);
  await e.save();
  res.json(toAdmin(e));
});

export const deleteQuotation = asyncHandler(async (req, res) => {
  const e = await loadEnquiry(req.params.id, res);
  if (!e) return;
  if (!mongoose.isValidObjectId(req.params.qid)) return res.status(400).json({ message: 'Invalid ID' });
  const q = e.quotations.id(req.params.qid);
  if (!q) return res.status(404).json({ message: 'Quotation not found' });
  if (q.status !== 'Draft') return res.status(400).json({ message: 'Only drafts can be deleted. Mark it Withdrawn instead.' });
  e.quotations.pull(q._id);
  await e.save();
  res.json(toAdmin(e));
});

/* ------------------------------ CSV ------------------------------ */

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

  const header = ['Enquiry ID', 'Received', 'Name', 'Phone', 'Email', 'Language', 'Project type', 'Budget', 'Status', 'Follow-up', 'Latest quotation (INR)', 'Quotation status', 'Idea', 'Scope summary', 'Internal notes'];
  const lines = docs.map((raw) => {
    const r = toAdmin(raw);
    const language = r.preferredLanguage === 'Other' && r.customLanguage ? `Other: ${r.customLanguage}` : r.preferredLanguage;
    const notes = (r.notes || []).map((n) => `${n.by || 'Admin'}${n.visibility === 'client' ? ' (shown to client)' : ''}: ${n.text}`).join(' | ');
    const q = (r.quotations || []).slice(-1)[0];
    return [r.enquiryId, day(r.createdAt), r.name, r.phone, r.email, language, r.projectType, r.budget, r.status, day(r.followUpDate), q ? q.total : '', q ? q.status : '', r.idea, r.scopeSummary, notes]
      .map((v, i) => cell(v, i === 3))
      .join(',');
  });

  const csv = '\uFEFF' + [header.map((h) => cell(h)).join(','), ...lines].join('\r\n'); // BOM: Excel reads Indic scripts
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="grolane-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`);
  res.send(csv);
});










// import mongoose from 'mongoose';
// import validator from 'validator';
// import Enquiry, { STATUSES } from '../models/Enquiry.js';
// import sendEmail from '../utils/sendEmail.js';
// import { asyncHandler } from '../middleware/errorHandler.js';

// const clean = (v = '') => validator.escape(String(v).trim());
// const CLOSED = ['Converted', 'Closed'];

// /* ------------------------------------------------------------------ *
//  * NOTE: the public form stores text HTML-escaped (e.g. D'Souza is saved
//  * as D&#x27;Souza and "/" as &#x2F;). Admin output decodes those fields
//  * again, and admin filters escape the search value the same way, so old
//  * and new records both work and no stored data has to change.
//  * ------------------------------------------------------------------ */
// const ESCAPED_FIELDS = ['name', 'phone', 'preferredLanguage', 'customLanguage', 'projectType', 'budget', 'idea', 'scopeSummary'];

// function toAdmin(doc) {
//   const o = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
//   for (const k of ESCAPED_FIELDS) if (typeof o[k] === 'string') o[k] = validator.unescape(o[k]);
//   delete o.__v;
//   return o;
// }

// const str = (v, max = 100) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
// const int = (v, def, min, max) => {
//   const n = parseInt(v, 10);
//   return Number.isFinite(n) ? Math.min(Math.max(n, min), max) : def;
// };
// const isoDay = /^\d{4}-\d{2}-\d{2}$/;
// const IST = '+05:30';

// /* ===================== PUBLIC (unchanged behaviour) ===================== */

// export const createEnquiry = async (req, res) => {
//   try {
//     const b = req.body;
//     if (b.website) return res.status(201).json({ enquiryId: 'GRL-OK' }); // honeypot: pretend success

//     const errors = [];
//     if (!b.name || b.name.trim().length < 2) errors.push('Name is required');
//     if (!b.phone || !/^\+?[0-9\s-]{8,16}$/.test(b.phone)) errors.push('Enter a valid phone number');
//     if (!b.email || !validator.isEmail(b.email)) errors.push('Enter a valid email');
//     if (!b.projectType) errors.push('Choose what you want to build');
//     if (!b.idea || b.idea.trim().length < 10) errors.push('Tell us a little more about your idea');
//     if (b.consent !== true) errors.push('Please accept the Privacy Policy');
//     if (errors.length) return res.status(400).json({ message: errors[0], errors });

//     const enquiry = await Enquiry.create({
//       name: clean(b.name),
//       phone: clean(b.phone),
//       email: String(b.email).trim().toLowerCase(),
//       preferredLanguage: clean(b.preferredLanguage || 'English'),
//       customLanguage: clean(b.customLanguage),
//       projectType: clean(b.projectType),
//       budget: clean(b.budget || 'Not decided yet'),
//       idea: clean(b.idea),
//       scopeSummary: clean(b.scopeSummary),
//       consent: true,
//     });

//     sendEmail({
//       subject: `New enquiry ${enquiry.enquiryId} - ${b.projectType}`,
//       text: `${b.name} (${b.phone}, ${b.email})\nLanguage: ${b.preferredLanguage}\n\n${b.idea}`,
//     });

//     res.status(201).json({ enquiryId: enquiry.enquiryId });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Something went wrong. Please try again.' });
//   }
// };

// export const trackEnquiry = asyncHandler(async (req, res) => {
//   const enquiryId = str(req.body?.enquiryId, 30).toUpperCase();
//   const email = str(req.body?.email, 200).toLowerCase();
//   if (!enquiryId || !email) return res.status(400).json({ message: 'Enter Reference ID and email' });
//   const e = await Enquiry.findOne({ enquiryId, email }).select('enquiryId status createdAt updatedAt');
//   if (!e) return res.status(404).json({ message: 'No enquiry found with these details' });
//   res.json(e);
// });

// /* ============================== ADMIN ============================== */

// // One filter builder shared by the table, and the CSV export (so export = what you see).
// function buildFilter(query) {
//   const f = {};

//   const status = str(query.status);
//   if (STATUSES.includes(status)) f.status = status;

//   const projectType = str(query.projectType, 60);
//   if (projectType) f.projectType = validator.escape(projectType);

//   const language = str(query.preferredLanguage, 40);
//   if (language) f.preferredLanguage = validator.escape(language);

//   const q = str(query.q, 80);
//   if (q) {
//     const rx = (s) => new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
//     const terms = [...new Set([q, validator.escape(q)])];
//     f.$or = terms.flatMap((t) => ['name', 'phone', 'email', 'enquiryId'].map((k) => ({ [k]: rx(t) })));
//   }

//   const from = str(query.from, 10);
//   const to = str(query.to, 10);
//   const range = {};
//   if (isoDay.test(from) && !isNaN(new Date(`${from}T00:00:00${IST}`))) range.$gte = new Date(`${from}T00:00:00${IST}`);
//   if (isoDay.test(to) && !isNaN(new Date(`${to}T23:59:59.999${IST}`))) range.$lte = new Date(`${to}T23:59:59.999${IST}`);
//   if (Object.keys(range).length) f.createdAt = range;

//   if (str(query.followUp) === 'overdue') {
//     f.followUpDate = { $lt: new Date() };
//     if (!f.status) f.status = { $nin: CLOSED };
//   }
//   return f;
// }

// export const listEnquiries = asyncHandler(async (req, res) => {
//   const filter = buildFilter(req.query);
//   const limit = int(req.query.limit, 20, 1, 100);
//   const total = await Enquiry.countDocuments(filter);
//   const pages = Math.max(Math.ceil(total / limit), 1);
//   const page = int(req.query.page, 1, 1, pages);
//   const sort = req.query.sort === 'oldest' ? 'createdAt' : '-createdAt';

//   const docs = await Enquiry.find(filter).sort(sort).skip((page - 1) * limit).limit(limit).lean();
//   res.json({ items: docs.map(toAdmin), total, page, pages, limit });
// });

// export const getStats = asyncHandler(async (req, res) => {
//   const now = new Date();
//   const dayMs = 86400000;
//   const weekAgo = new Date(now - 7 * dayMs);
//   const fortnightAgo = new Date(now - 14 * dayMs);

//   const [byStatusRaw, newThisWeek, overdueFollowUps, byTypeRaw, dailyRaw, recent] = await Promise.all([
//     Enquiry.aggregate([{ $group: { _id: '$status', n: { $sum: 1 } } }]),
//     Enquiry.countDocuments({ createdAt: { $gte: weekAgo } }),
//     Enquiry.countDocuments({ followUpDate: { $lt: now }, status: { $nin: CLOSED } }),
//     Enquiry.aggregate([{ $group: { _id: '$projectType', n: { $sum: 1 } } }, { $sort: { n: -1 } }, { $limit: 6 }]),
//     Enquiry.aggregate([
//       { $match: { createdAt: { $gte: fortnightAgo } } },
//       { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt', timezone: 'Asia/Kolkata' } }, n: { $sum: 1 } } },
//     ]),
//     Enquiry.find().sort('-createdAt').limit(5).select('enquiryId name projectType status createdAt').lean(),
//   ]);

//   const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0]));
//   byStatusRaw.forEach((r) => { if (r._id in byStatus) byStatus[r._id] = r.n; });
//   const total = Object.values(byStatus).reduce((a, b) => a + b, 0);

//   // last 14 days in India time, zero-filled
//   const perDay = Object.fromEntries(dailyRaw.map((d) => [d._id, d.n]));
//   const daily = Array.from({ length: 14 }, (_, i) => {
//     const date = new Date(now.getTime() + 5.5 * 3600000 - (13 - i) * dayMs).toISOString().slice(0, 10);
//     return { date, count: perDay[date] || 0 };
//   });

//   res.json({
//     total,
//     newThisWeek,
//     overdueFollowUps,
//     byStatus,
//     byType: byTypeRaw.map((r) => ({ type: validator.unescape(r._id || ''), count: r.n })),
//     daily,
//     recent: recent.map(toAdmin),
//   });
// });

// export const updateEnquiry = asyncHandler(async (req, res) => {
//   if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid ID' });
//   const e = await Enquiry.findById(req.params.id);
//   if (!e) return res.status(404).json({ message: 'Enquiry not found' });

//   const { status, followUpDate, note } = req.body || {};
//   let changed = false;

//   if (status !== undefined) {
//     if (typeof status !== 'string' || !STATUSES.includes(status)) return res.status(400).json({ message: 'Invalid status' });
//     e.status = status;
//     changed = true;
//   }

//   if (followUpDate !== undefined) {
//     if (followUpDate === null || followUpDate === '') {
//       e.followUpDate = null;
//     } else {
//       const d = typeof followUpDate === 'string' ? new Date(followUpDate) : null;
//       if (!d || isNaN(d)) return res.status(400).json({ message: 'Invalid follow-up date' });
//       e.followUpDate = d;
//     }
//     changed = true;
//   }

//   if (note !== undefined) {
//     const text = typeof note === 'string' ? note.trim() : '';
//     if (!text || text.length > 1000) return res.status(400).json({ message: 'Note must be 1 to 1000 characters' });
//     e.notes.push({ text, by: req.user.name });
//     changed = true;
//   }

//   if (!changed) return res.status(400).json({ message: 'Nothing to update' });
//   await e.save();
//   res.json(toAdmin(e));
// });

// // Spreadsheet formula-injection guard: cells starting with = + - @ are prefixed with '
// const cell = (v, isPhone = false) => {
//   let s = v == null ? '' : String(v);
//   const phoneOk = isPhone && /^\+[\d\s-]+$/.test(s);
//   if (/^[=+\-@\t\r]/.test(s) && !phoneOk) s = `'${s}`;
//   return `"${s.replace(/"/g, '""')}"`;
// };

// export const exportCsv = asyncHandler(async (req, res) => {
//   const docs = await Enquiry.find(buildFilter(req.query)).sort('-createdAt').limit(10000).lean();
//   const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');

//   const header = ['Enquiry ID', 'Received', 'Name', 'Phone', 'Email', 'Language', 'Project type', 'Budget', 'Status', 'Follow-up', 'Idea', 'Scope summary', 'Internal notes'];
//   const lines = docs.map((raw) => {
//     const r = toAdmin(raw);
//     const language = r.preferredLanguage === 'Other' && r.customLanguage ? `Other: ${r.customLanguage}` : r.preferredLanguage;
//     const notes = (r.notes || []).map((n) => `${n.by || 'Admin'}: ${n.text}`).join(' | ');
//     return [r.enquiryId, day(r.createdAt), r.name, r.phone, r.email, language, r.projectType, r.budget, r.status, day(r.followUpDate), r.idea, r.scopeSummary, notes]
//       .map((v, i) => cell(v, i === 3))
//       .join(',');
//   });

//   // BOM so Excel opens Kannada / Tamil / Telugu / Hindi text correctly
//   const csv = '\uFEFF' + [header.map((h) => cell(h)).join(','), ...lines].join('\r\n');
//   res.setHeader('Content-Type', 'text/csv; charset=utf-8');
//   res.setHeader('Content-Disposition', `attachment; filename="grolane-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`);
//   res.send(csv);
// });
import mongoose from 'mongoose';

export const STATUSES = [
  'New', 'Contacted', 'Discussion', 'Requirement Gathering', 'Proposal Sent',
  'Quotation Sent', 'Negotiation', 'Converted', 'On Hold', 'Closed',
];
export const PROJECT_TYPES = [
  'Mobile Application', 'Web Application', 'Business Website', 'CRM / ERP Software',
  'Fintech Application', 'E-commerce Platform', 'Custom Software', 'Other / New Idea',
];
export const QUOTE_STATUSES = ['Draft', 'Sent', 'Accepted', 'Declined', 'Withdrawn'];

// visibility: 'internal' = team only (default, so every old note stays private)
//             'client'   = also shown to the client on the tracking page
const noteSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true, maxlength: 1000 },
    by: String,
    at: { type: Date, default: Date.now },
    visibility: { type: String, enum: ['internal', 'client'], default: 'internal' },
  },
  { _id: false }
);

const historySchema = new mongoose.Schema({ status: String, at: { type: Date, default: Date.now } }, { _id: false });

const itemSchema = new mongoose.Schema(
  { description: { type: String, required: true, trim: true, maxlength: 200 }, amount: { type: Number, required: true, min: 0 } },
  { _id: false }
);

// subtotal / gstAmount / total are always calculated on the server
const quotationSchema = new mongoose.Schema(
  {
    number: String,
    title: { type: String, trim: true, maxlength: 120 },
    status: { type: String, enum: QUOTE_STATUSES, default: 'Draft' },
    items: { type: [itemSchema], default: [] },
    discount: { type: Number, default: 0, min: 0 },
    gstPercent: { type: Number, default: 0, min: 0, max: 100 },
    subtotal: Number,
    gstAmount: Number,
    total: Number,
    validUntil: Date,
    timeline: { type: String, trim: true, maxlength: 200 },
    paymentTerms: { type: String, trim: true, maxlength: 1000 },
    inclusions: { type: String, trim: true, maxlength: 2000 },
    exclusions: { type: String, trim: true, maxlength: 2000 },
    message: { type: String, trim: true, maxlength: 2000 },
    sentAt: Date,
  },
  { timestamps: true }
);

const enquirySchema = new mongoose.Schema(
  {
    enquiryId: { type: String, unique: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    preferredLanguage: { type: String, default: 'English' },
    customLanguage: { type: String, trim: true, maxlength: 50 },
    projectType: { type: String, required: true }, // joined text, e.g. "Web Application, Mobile Application"
    projectTypes: { type: [String], default: [] },  // the same choices as a list (new enquiries)
    budget: { type: String, default: 'Not decided yet' },
    idea: { type: String, required: true, trim: true, maxlength: 3000 },
    scopeSummary: { type: String, trim: true, maxlength: 1500 },
    consent: { type: Boolean, required: true },
    status: { type: String, enum: STATUSES, default: 'New' },
    statusHistory: { type: [historySchema], default: [] },
    followUpDate: Date,
    notes: [noteSchema],
    quotations: { type: [quotationSchema], default: [] },
  },
  { timestamps: true }
);

enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ status: 1, createdAt: -1 });
enquirySchema.index({ followUpDate: 1 });

// Generates GRL-2026-4821 style IDs and starts the status history
enquirySchema.pre('validate', async function (next) {
  if (this.isNew && !this.statusHistory.length) this.statusHistory.push({ status: this.status || 'New' });
  if (this.enquiryId) return next();
  const year = new Date().getFullYear();
  for (let i = 0; i < 5; i++) {
    const id = `GRL-${year}-${Math.floor(1000 + Math.random() * 9000)}`;
    if (!(await this.constructor.exists({ enquiryId: id }))) {
      this.enquiryId = id;
      return next();
    }
  }
  next(new Error('Could not generate enquiry ID'));
});

export default mongoose.model('Enquiry', enquirySchema);
import mongoose from 'mongoose';

export const STATUSES = ['New', 'Contacted', 'Discussion', 'Requirement Gathering', 'Proposal Sent', 'Converted', 'Closed'];

const noteSchema = new mongoose.Schema(
  { text: { type: String, required: true, trim: true, maxlength: 1000 }, by: String, at: { type: Date, default: Date.now } },
  { _id: false }
);

const enquirySchema = new mongoose.Schema(
  {
    enquiryId: { type: String, unique: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    preferredLanguage: { type: String, default: 'English' },
    customLanguage: { type: String, trim: true, maxlength: 50 },
    projectType: { type: String, required: true },
    budget: { type: String, default: 'Not decided yet' },
    idea: { type: String, required: true, trim: true, maxlength: 3000 },
    scopeSummary: { type: String, trim: true, maxlength: 1500 },
    consent: { type: Boolean, required: true },
    status: { type: String, enum: STATUSES, default: 'New' },
    followUpDate: Date,
    notes: [noteSchema],
  },
  { timestamps: true }
);


enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ status: 1, createdAt: -1 });
enquirySchema.index({ followUpDate: 1 });

// Generates GRL-2026-4821 style IDs
enquirySchema.pre('validate', async function (next) {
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

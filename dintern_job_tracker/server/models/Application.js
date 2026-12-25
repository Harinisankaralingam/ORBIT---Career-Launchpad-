import mongoose from 'mongoose';
export const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer Received', 'Rejected', 'Withdrawn'];
export const TYPES = ['Full-time', 'Part-time', 'Internship', 'Remote', 'Contract'];
const text = (max, required = false) => ({ type: String, trim: true, maxlength: max, required });
export default mongoose.model('Application', new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  companyName: text(100, true), jobRole: text(100, true),
  applicationDate: { type: Date, required: true },
  status: { type: String, enum: STATUSES, required: true, default: 'Applied' },
  jobType: { type: String, enum: TYPES, default: 'Internship' },
  location: text(100), notes: text(2000),
  applicationLink: { ...text(500), match: [/^(https?:\/\/.+)?$/, 'Link must start with http:// or https://'] },
  interviewDate: Date,
  history: [{ _id: false, status: String, at: Date }],
}, { timestamps: true }));

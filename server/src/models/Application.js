import mongoose from 'mongoose';
import { STATUSES } from '../validation/application.js';

// Dates are stored as YYYY-MM-DD strings: they are calendar days with no
// time zone, and they still sort correctly.
const applicationSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, maxlength: 100 },
    role: { type: String, required: true, maxlength: 100 },
    status: { type: String, enum: STATUSES, default: 'Applied', index: true },
    appliedOn: { type: String, required: true },
    deadline: { type: String, default: '' },
    notes: { type: String, default: '', maxlength: 1000 },
  },
  { timestamps: true },
);

export default mongoose.model('Application', applicationSchema);

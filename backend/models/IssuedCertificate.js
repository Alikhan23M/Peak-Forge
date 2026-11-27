const mongoose = require('mongoose');
const crypto = require('crypto');

const issuedCertificateSchema = new mongoose.Schema({
  clientName: { type: String, required: true, trim: true },
  clientEmail: { type: String, trim: true, lowercase: true },
  clientPhone: { type: String, trim: true },
  certificateTitle: { type: String, required: true, trim: true },
  courseCode: { type: String, trim: true, default: '' },
  courseDuration: { type: String, trim: true, default: '' },
  description: { type: String, trim: true },
  issueDate: { type: Date, default: Date.now },
  expiryDate: { type: Date, default: null },
  verificationKey: { type: String, unique: true },
  category: {
    type: String,
    enum: ['Completion', 'Course Certification', 'Achievement', 'Specialist', 'Fitness Level', 'Competition'],
    default: 'Course Certification',
  },
  status: {
    type: String,
    enum: ['Active', 'Revoked', 'Expired'],
    default: 'Active',
  },
  imageUrl: { type: String, default: null },
  createdAt: { type: Date, default: Date.now },
});

// Auto-generate a unique verification key before save
issuedCertificateSchema.pre('validate', function (next) {
  if (!this.verificationKey) {
    const hex = crypto.randomBytes(5).toString('hex').toUpperCase();
    this.verificationKey = `PF-${hex.slice(0, 6)}-${hex.slice(6)}`;
  }
  next();
});

module.exports = mongoose.model('IssuedCertificate', issuedCertificateSchema);

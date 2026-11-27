const mongoose = require('mongoose');

const certificationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  issuingBody: {
    type: String,
    required: [true, 'Issuing body is required'],
    trim: true,
  },
  year: {
    type: Number,
    min: 1900,
    max: new Date().getFullYear() + 1,
  },
  category: {
    type: String,
    enum: ['Award', 'License', 'Partnership', 'Achievement'],
    default: 'Achievement',
  },
  imageUrl: {
    type: String,
    default: null,
  },
  description: {
    type: String,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Certification', certificationSchema);

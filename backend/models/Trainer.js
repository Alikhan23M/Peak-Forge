const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Trainer name is required'],
    trim: true,
  },
  specialty: {
    type: String,
    required: [true, 'Specialty is required'],
    trim: true,
  },
  experience: {
    type: String,
    default: '5+ Years Experience',
    trim: true,
  },
  bio: {
    type: String,
    trim: true,
  },
  imageUrl: {
    type: String,
    default: null,
  },
  phone: {
    type: String,
    trim: true,
  },
  whatsapp: {
    type: String,
    trim: true,
  },
  instagramUrl: {
    type: String,
    trim: true,
  },
  title: {
    type: String,
    trim: true,
    default: 'Head Fitness Coach',
  },
  tagline: {
    type: String,
    trim: true,
  },
  certifications: [{
    name: String,
    issuingBody: String,
    year: Number,
    imageUrl: { type: String, default: null },
  }],
  education: [{ degree: String, institution: String, year: Number }],
  achievements: [String],
  order: {
    type: Number,
    default: 0,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Trainer', trainerSchema);

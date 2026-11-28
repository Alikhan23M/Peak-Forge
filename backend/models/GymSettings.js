const mongoose = require('mongoose');

const gymSettingsSchema = new mongoose.Schema({
  gymFee: {
    type: Number,
    required: [true, 'Compulsory one-time admission fee is required'],
    default: 2000,
    min: [0, 'Admission fee cannot be negative'],
  },
  monthlyFee: {
    type: Number,
    required: [true, 'Compulsory monthly charge is required'],
    default: 3000,
    min: [0, 'Monthly fee cannot be negative'],
  },
  description: {
    type: String,
    default: 'Standard academy admission and monthly training charges.',
  },
  // Address & Contacts
  address: {
    type: String,
    default: 'PeakForge Strength & Conditioning Academy, Main Jahangira Road, Near Educator School Panjpir, Swabi',
  },
  email: {
    type: String,
    default: 'admin@peakforge.com',
  },
  phone: {
    type: String,
    default: '+92 313 9000000',
  },
  whatsapp: {
    type: String,
    default: '+92 313 9000000',
  },
  // Social Media Profiles
  facebookUrl: {
    type: String,
    default: 'https://www.facebook.com/share/1NUvECVRiR/',
  },
  instagramUrl: {
    type: String,
    default: '',
  },
  youtubeUrl: {
    type: String,
    default: '',
  },
  twitterUrl: {
    type: String,
    default: '',
  },
  tiktokUrl: {
    type: String,
    default: '',
  },
  linkedinUrl: {
    type: String,
    default: '',
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('GymSettings', gymSettingsSchema);

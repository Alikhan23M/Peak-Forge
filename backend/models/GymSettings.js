const mongoose = require('mongoose');

const gymSettingsSchema = new mongoose.Schema({
  gymFee: {
    type: Number,
    required: [true, 'Compulsory one-time gym fee is required'],
    default: 2000,
    min: [0, 'Gym fee cannot be negative'],
  },
  monthlyFee: {
    type: Number,
    required: [true, 'Compulsory monthly charge is required'],
    default: 3000,
    min: [0, 'Monthly fee cannot be negative'],
  },
  lockerFee: {
    type: Number,
    required: [true, 'Locker fee is required'],
    default: 500,
    min: [0, 'Locker fee cannot be negative'],
  },
  description: {
    type: String,
    default: 'Standard compulsory gym admission and monthly maintenance charges.',
  },
  // Address & Contacts
  address: {
    type: String,
    default: 'PeakForge Strength & Conditioning Academy, Main Jahangira Road, Near Educator School Panjpir, Swabi',
  },
  email: {
    type: String,
    default: 'finessfactoryGYm@gmail.com',
  },
  phone: {
    type: String,
    default: '+92 313 9000000',
  },
  whatsapp: {
    type: String,
    default: '+92 313 9000000',
  },
  // Opening Hours (Admin configurable, Men's Gym)
  weekdayHours: {
    type: String,
    default: 'Monday – Saturday: 6:00 AM – 11:30 PM',
  },
  sundayHours: {
    type: String,
    default: 'Sunday: 4:00 PM – 10:00 PM',
  },
  hoursNote: {
    type: String,
    default: 'Men-Only Fitness Facility (Open 7 Days)',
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
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('GymSettings', gymSettingsSchema);

const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true,
  },
  code: {
    type: String,
    trim: true,
    uppercase: true,
  },
  level: {
    type: String,
    enum: ['Level 1 - Foundation', 'Level 2 - Specialist', 'Level 3 - Master Coach', 'Workshop & Masterclass'],
    default: 'Level 1 - Foundation',
  },
  duration: {
    type: String,
    default: '6 Weeks (Hybrid)',
    trim: true,
  },
  price: {
    type: Number,
    required: [true, 'Course fee is required'],
    min: 0,
  },
  format: {
    type: String,
    default: 'Hybrid (Online Theory + Onsite Practical)',
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  prerequisites: {
    type: String,
    default: 'Open to all aspiring trainers, coaches, and sports science enthusiasts.',
  },
  curriculum: [
    {
      type: String,
      trim: true,
    },
  ],
  certificationIssued: {
    type: String,
    default: 'Accredited Strength & Conditioning Coach Certificate',
  },
  imageUrl: {
    type: String,
    default: null,
  },
  isPopular: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  order: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Course', courseSchema);

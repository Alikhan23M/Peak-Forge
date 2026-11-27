const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required'],
    trim: true,
  },
  eventType: {
    type: String,
    enum: ['Workshop', 'Hands-on Clinic', 'Masterclass', 'Seminar', 'Conference'],
    default: 'Workshop',
  },
  date: {
    type: String,
    required: [true, 'Event date is required'],
    trim: true,
  },
  time: {
    type: String,
    default: '10:00 AM – 4:00 PM',
    trim: true,
  },
  venue: {
    type: String,
    default: 'PeakForge Academy Campus, Panjpir Swabi',
    trim: true,
  },
  city: {
    type: String,
    default: 'Swabi',
    trim: true,
  },
  speaker: {
    type: String,
    default: 'Academy Senior Faculty',
    trim: true,
  },
  price: {
    type: Number,
    default: 0,
    min: 0,
  },
  seatsTotal: {
    type: Number,
    default: 30,
  },
  seatsLeft: {
    type: Number,
    default: 15,
  },
  description: {
    type: String,
    trim: true,
  },
  topics: [
    {
      type: String,
      trim: true,
    },
  ],
  isActive: {
    type: Boolean,
    default: true,
  },
  imageUrl: {
    type: String,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Event', eventSchema);

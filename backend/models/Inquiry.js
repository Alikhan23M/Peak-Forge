const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Sender name is required'],
    trim: true,
  },
  contact: {
    type: String,
    required: [true, 'WhatsApp number or email is required'],
    trim: true,
  },
  category: {
    type: String,
    default: 'Course Enrollment Inquiry',
    trim: true,
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true,
  },
  status: {
    type: String,
    enum: ['Unread', 'In Progress', 'Resolved'],
    default: 'Unread',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Inquiry', inquirySchema);

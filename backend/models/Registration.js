const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true,
  },
  // Either Email OR Phone number is required
  email: {
    type: String,
    trim: true,
    lowercase: true,
    default: null,
  },
  phone: {
    type: String,
    trim: true,
    default: null,
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: [10, 'Age must be at least 10'],
    max: [100, 'Age must be at most 100'],
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: [true, 'Gender is required'],
    default: 'Male',
  },
  address: {
    type: String,
    trim: true,
  },
  city: {
    type: String,
    trim: true,
    default: 'Swabi',
  },
  // Academy Enrollment Type
  registrationType: {
    type: String,
    enum: ['Course Enrollment', 'Event Booking', 'Academy Membership'],
    default: 'Course Enrollment',
  },
  // Course association
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    default: null,
  },
  courseName: {
    type: String,
    default: null,
  },
  coursePrice: {
    type: Number,
    default: 0,
  },
  // Event association
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    default: null,
  },
  eventName: {
    type: String,
    default: null,
  },
  eventPrice: {
    type: Number,
    default: 0,
  },
  // Compulsory Base Fees (set by Admin at time of registration)
  gymFee: {
    type: Number,
    default: 0,
  },
  monthlyFee: {
    type: Number,
    default: 0,
  },
  months: {
    type: Number,
    default: 1,
    min: [1, 'Must register for at least 1 month'],
  },
  // Optional Locker Facility
  hasLocker: {
    type: Boolean,
    default: false,
  },
  lockerFee: {
    type: Number,
    default: 0,
  },
  // Optional Membership Plan
  planId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Plan',
    default: null,
    required: false, // Explicitly optional
  },
  planName: {
    type: String,
    default: 'None (Base Only)',
  },
  planPrice: {
    type: Number,
    default: 0,
  },
  // Total calculated fee (gymFee + (monthlyFee * months) + planPrice)
  totalAmount: {
    type: Number,
    required: [true, 'Total amount is required'],
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required'],
  },
  paymentStatus: {
    type: String,
    enum: ['Pending (Pay at Counter)', 'Paid / Approved', 'Cancelled'],
    default: 'Pending (Pay at Counter)',
  },
  notes: {
    type: String,
    trim: true,
  },
  subscriptionStatus: {
    type: String,
    enum: ['Active', 'Inactive', 'On Hold'],
    default: 'Active',
  },
  registeredAt: {
    type: Date,
    default: Date.now,
  },
});

// Custom validator to ensure either email or phone is present
registrationSchema.pre('validate', function (next) {
  if (!this.email && !this.phone) {
    this.invalidate('email', 'Either Email or Phone number is required.');
    this.invalidate('phone', 'Either Email or Phone number is required.');
  }
  next();
});

module.exports = mongoose.model('Registration', registrationSchema);

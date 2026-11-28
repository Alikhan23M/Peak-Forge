const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');
const Plan = require('../models/Plan');
const Course = require('../models/Course');
const Event = require('../models/Event');
const GymSettings = require('../models/GymSettings');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/register
// @desc    Submit a new academy enrollment / event booking / membership (public)
// @access  Public
router.post('/', async (req, res, next) => {
  try {
    const {
      fullName,
      email,
      phone,
      age,
      gender,
      address,
      city,
      registrationType,
      courseId,
      eventId,
      planId,
      months,
      startDate,
      notes,
    } = req.body;

    // Basic validation
    if (!fullName || !age || !gender) {
      return res.status(400).json({
        message: 'fullName, age, and gender are required.',
      });
    }

    if (!email && !phone) {
      return res.status(400).json({
        message: 'Please provide at least an Email address or Phone number to register.',
      });
    }

    // Normalize gender capitalization
    const normalizedGender = gender
      ? gender.charAt(0).toUpperCase() + gender.slice(1).toLowerCase()
      : 'Male';

    // 1. Fetch current Compulsory Gym Settings
    let settings = await GymSettings.findOne();
    if (!settings) {
      settings = await GymSettings.create({ gymFee: 2000, monthlyFee: 3000 });
    }
    const registeredMonths = Math.max(1, Number(months) || 1);

    let finalType = registrationType || 'Course Enrollment';
    let finalCourseId = null;
    let finalCourseName = null;
    let finalCoursePrice = 0;
    let finalEventId = null;
    let finalEventName = null;
    let finalEventPrice = 0;
    let finalPlanId = null;
    let finalPlanName = 'None (Base Only)';
    let finalPlanPrice = 0;
    let gymFee = 0;
    let monthlyFee = 0;

    // 2. Handle based on registrationType
    if (finalType === 'Course Enrollment' || courseId) {
      finalType = 'Course Enrollment';
      if (courseId && courseId !== 'none') {
        const course = await Course.findById(courseId);
        if (course) {
          finalCourseId = course._id;
          finalCourseName = `${course.code ? `[${course.code}] ` : ''}${course.title}`;
          finalCoursePrice = course.price;
        }
      }
      if (!finalCourseName && req.body.courseName) {
        finalCourseName = req.body.courseName;
        finalCoursePrice = Number(req.body.coursePrice) || 0;
      }
    } else if (finalType === 'Event Booking' || eventId) {
      finalType = 'Event Booking';
      if (eventId && eventId !== 'none') {
        const ev = await Event.findById(eventId);
        if (ev) {
          finalEventId = ev._id;
          finalEventName = `${ev.eventType ? `[${ev.eventType}] ` : ''}${ev.title}`;
          finalEventPrice = ev.price || 0;
        }
      }
      if (!finalEventName && req.body.eventName) {
        finalEventName = req.body.eventName;
        finalEventPrice = Number(req.body.eventPrice) || 0;
      }
    } else {
      // Academy / Gym Membership
      finalType = 'Academy Membership';
      gymFee = settings.gymFee || 0;
      monthlyFee = settings.monthlyFee || 0;

      if (planId && planId !== 'none' && planId !== '') {
        const plan = await Plan.findById(planId);
        if (plan) {
          finalPlanId = plan._id;
          finalPlanName = plan.name;
          finalPlanPrice = plan.price;
        }
      }
    }

    // 3. Compute Total Amount
    let totalAmount = 0;
    if (finalType === 'Course Enrollment') {
      totalAmount = finalCoursePrice;
    } else if (finalType === 'Event Booking') {
      totalAmount = finalEventPrice;
    } else {
      totalAmount = gymFee + (monthlyFee * registeredMonths) + finalPlanPrice;
    }

    const registration = new Registration({
      fullName,
      email: email?.trim().toLowerCase() || null,
      phone: phone?.trim() || null,
      age: Number(age),
      gender: normalizedGender,
      address,
      city: city || 'Swabi',
      registrationType: finalType,
      courseId: finalCourseId,
      courseName: finalCourseName,
      coursePrice: finalCoursePrice,
      eventId: finalEventId,
      eventName: finalEventName,
      eventPrice: finalEventPrice,
      gymFee,
      monthlyFee,
      months: registeredMonths,
      hasLocker: false,
      lockerFee: 0,
      planId: finalPlanId,
      planName: finalPlanName,
      planPrice: finalPlanPrice,
      totalAmount,
      startDate: startDate || new Date(),
      notes,
    });

    const saved = await registration.save();
    res.status(201).json({
      message: 'Registration submitted successfully. Please pay at the counter / via official bank transfer.',
      registration: saved,
    });
  } catch (err) {
    next(err);
  }
});

// @route   GET /api/register/my-subscription
// @desc    Client portal lookup: find registrations by email or phone (public)
// @access  Public
router.get('/my-subscription', async (req, res, next) => {
  try {
    const rawContact = (req.query.contact || req.query.email || req.query.phone || '').trim();
    if (!rawContact) {
      return res.status(400).json({ message: 'Please provide either an email or phone number to look up your enrollments.' });
    }

    let registrations = [];
    if (rawContact.includes('@')) {
      registrations = await Registration.find({ email: rawContact.toLowerCase() })
        .populate('planId', 'name duration price features')
        .populate('courseId', 'title code level duration format certificationIssued')
        .populate('eventId', 'title eventType date time venue city')
        .sort({ registeredAt: -1 });
    } else {
      const digits = rawContact.replace(/[^0-9]/g, '');
      if (digits.length < 7) {
        return res.status(400).json({ message: 'Please enter a valid email address or phone number (at least 7 digits).' });
      }
      const tail = digits.slice(-10);
      const candidates = await Registration.find({ phone: { $exists: true, $ne: null } })
        .populate('planId', 'name duration price features')
        .populate('courseId', 'title code level duration format certificationIssued')
        .populate('eventId', 'title eventType date time venue city')
        .sort({ registeredAt: -1 });

      registrations = candidates.filter((r) => {
        const rDigits = (r.phone || '').replace(/[^0-9]/g, '');
        return rDigits && (rDigits === digits || rDigits.endsWith(tail) || digits.endsWith(rDigits.slice(-10)));
      });
    }

    if (!registrations || registrations.length === 0) {
      return res.status(404).json({ message: 'No enrollment or subscription record found for the provided contact details.' });
    }

    res.status(200).json(registrations);
  } catch (err) {
    next(err);
  }
});

// @route   GET /api/register
// @desc    Get all registrations sorted by newest (admin only)
// @access  Protected
router.get('/', protect, async (req, res, next) => {
  try {
    const registrations = await Registration.find()
      .populate('planId', 'name duration price isActive')
      .populate('courseId', 'title code level duration price format')
      .populate('eventId', 'title eventType date venue city price')
      .sort({ registeredAt: -1 });

    res.status(200).json(registrations);
  } catch (err) {
    next(err);
  }
});

// @route   PATCH /api/register/:id/status
// @desc    Update payment status and/or subscription status of a registration (admin only)
// @access  Protected
router.patch('/:id/status', protect, async (req, res, next) => {
  try {
    const { paymentStatus, subscriptionStatus } = req.body;

    const updates = {};

    if (paymentStatus) {
      const allowedPaymentStatuses = ['Pending (Pay at Counter)', 'Paid / Approved', 'Cancelled'];
      if (!allowedPaymentStatuses.includes(paymentStatus)) {
        return res.status(400).json({
          message: `paymentStatus must be one of: ${allowedPaymentStatuses.join(', ')}`,
        });
      }
      updates.paymentStatus = paymentStatus;
    }

    if (subscriptionStatus) {
      const allowedSubscriptionStatuses = ['Active', 'Inactive', 'On Hold'];
      if (!allowedSubscriptionStatuses.includes(subscriptionStatus)) {
        return res.status(400).json({
          message: `subscriptionStatus must be one of: ${allowedSubscriptionStatuses.join(', ')}`,
        });
      }
      updates.subscriptionStatus = subscriptionStatus;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid status fields provided to update.' });
    }

    const updated = await Registration.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    ).populate('planId', 'name duration price');

    if (!updated) {
      return res.status(404).json({ message: 'Registration not found.' });
    }

    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
});

// @route   DELETE /api/register/:id
// @desc    Delete a registration (admin only)
// @access  Protected
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const deleted = await Registration.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Registration not found.' });
    }

    res.status(200).json({ message: 'Registration deleted successfully.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

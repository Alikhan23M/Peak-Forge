const express = require('express');
const router = express.Router();
const GymSettings = require('../models/GymSettings');
const { protect } = require('../middleware/authMiddleware');

// Helper to get or create settings singleton
const getOrCreateSettings = async () => {
  let settings = await GymSettings.findOne();
  if (!settings) {
    settings = await GymSettings.create({
      gymFee: 2000,
      monthlyFee: 3000,
      description: 'Standard compulsory gym fee and monthly maintenance charges.',
      address: 'PeakForge Strength & Conditioning Academy, Main Jahangira Road, Near Educator School Panjpir, Swabi',
      email: 'finessfactoryGYm@gmail.com',
      phone: '+92 313 9000000',
      whatsapp: '+92 313 9000000',
      weekdayHours: 'Monday – Saturday: 6:00 AM – 11:30 PM',
      sundayHours: 'Sunday: 4:00 PM – 10:00 PM',
      hoursNote: 'Men-Only Fitness Facility',
      facebookUrl: 'https://www.facebook.com/share/1NUvECVRiR/',
      lockerFee: 500,
    });
  } else {
    // Migrate fields if they were missing in existing document
    let changed = false;
    if (settings.lockerFee === undefined || settings.lockerFee === null) {
      settings.lockerFee = 500;
      changed = true;
    }
    if (!settings.address || settings.address.startsWith('Fitness Factory Gym')) {
      settings.address = 'PeakForge Strength & Conditioning Academy, Main Jahangira Road, Near Educator School Panjpir, Swabi';
      changed = true;
    }
    if (!settings.email || settings.email.includes('example.com') || settings.email.includes('fitnessfactorygym.pk')) {
      settings.email = 'finessfactoryGYm@gmail.com';
      changed = true;
    }
    if (!settings.facebookUrl) {
      settings.facebookUrl = 'https://www.facebook.com/share/1NUvECVRiR/';
      changed = true;
    }
    if (!settings.weekdayHours) {
      settings.weekdayHours = 'Monday – Saturday: 6:00 AM – 11:30 PM';
      changed = true;
    }
    if (!settings.sundayHours) {
      settings.sundayHours = 'Sunday: 4:00 PM – 10:00 PM';
      changed = true;
    }
    if (!settings.hoursNote) {
      settings.hoursNote = 'Men-Only Fitness Facility';
      changed = true;
    }
    if (changed) {
      await settings.save();
    }
  }
  return settings;
};

// @route   GET /api/settings
// @desc    Get current gym compulsory fees, contact info, and opening hours (public)
// @access  Public
router.get('/', async (req, res, next) => {
  try {
    const settings = await getOrCreateSettings();
    res.status(200).json(settings);
  } catch (err) {
    next(err);
  }
});

// @route   PUT /api/settings
// @desc    Update compulsory gym fee, opening hours, address, contacts & social links (admin only)
// @access  Protected
router.put('/', protect, async (req, res, next) => {
  try {
    const {
      gymFee,
      monthlyFee,
      lockerFee,
      description,
      address,
      email,
      phone,
      whatsapp,
      weekdayHours,
      sundayHours,
      hoursNote,
      facebookUrl,
      instagramUrl,
      youtubeUrl,
      twitterUrl,
    } = req.body;

    let settings = await GymSettings.findOne();
    if (!settings) {
      settings = new GymSettings({});
    }

    if (gymFee !== undefined) settings.gymFee = Math.max(0, Number(gymFee));
    if (monthlyFee !== undefined) settings.monthlyFee = Math.max(0, Number(monthlyFee));
    if (lockerFee !== undefined) settings.lockerFee = Math.max(0, Number(lockerFee));
    if (description !== undefined) settings.description = description;

    if (address !== undefined) settings.address = address;
    if (email !== undefined) settings.email = email;
    if (phone !== undefined) settings.phone = phone;
    if (whatsapp !== undefined) settings.whatsapp = whatsapp;

    if (weekdayHours !== undefined) settings.weekdayHours = weekdayHours;
    if (sundayHours !== undefined) settings.sundayHours = sundayHours;
    if (hoursNote !== undefined) settings.hoursNote = hoursNote;

    if (facebookUrl !== undefined) settings.facebookUrl = facebookUrl;
    if (instagramUrl !== undefined) settings.instagramUrl = instagramUrl;
    if (youtubeUrl !== undefined) settings.youtubeUrl = youtubeUrl;
    if (twitterUrl !== undefined) settings.twitterUrl = twitterUrl;

    settings.updatedAt = Date.now();

    const saved = await settings.save();
    res.status(200).json({
      message: 'Gym settings and opening hours updated successfully.',
      settings: saved,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

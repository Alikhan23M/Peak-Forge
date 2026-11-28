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
      description: 'Standard academy admission fee and monthly charges.',
      address: 'PeakForge Strength & Conditioning Academy, Main Jahangira Road, Near Educator School Panjpir, Swabi',
      email: 'admin@peakforge.com',
      phone: '+92 313 9000000',
      whatsapp: '+92 313 9000000',
      facebookUrl: 'https://www.facebook.com/share/1NUvECVRiR/',
    });
  } else {
    // Migrate legacy fields if still referencing old brand
    let changed = false;
    if (!settings.address || settings.address.startsWith('Fitness Factory Gym')) {
      settings.address = 'PeakForge Strength & Conditioning Academy, Main Jahangira Road, Near Educator School Panjpir, Swabi';
      changed = true;
    }
    if (
      !settings.email ||
      settings.email.includes('example.com') ||
      settings.email.includes('fitnessfactory') ||
      settings.email.includes('finessfactory')
    ) {
      settings.email = 'admin@peakforge.com';
      changed = true;
    }
    if (settings.facebookUrl === undefined || settings.facebookUrl === null) {
      settings.facebookUrl = 'https://www.facebook.com/share/1NUvECVRiR/';
      changed = true;
    }
    if (changed) {
      await settings.save();
    }
    const raw = settings.toObject({ getters: false, virtuals: false });
    if (
      raw.weekdayHours !== undefined ||
      raw.sundayHours !== undefined ||
      raw.hoursNote !== undefined ||
      raw.lockerFee !== undefined
    ) {
      await GymSettings.collection.updateOne(
        { _id: settings._id },
        { $unset: { weekdayHours: '', sundayHours: '', hoursNote: '', lockerFee: '' } }
      );
      settings = await GymSettings.findById(settings._id);
    }
  }
  return settings;
};

// @route   GET /api/settings
// @desc    Get current platform fees, contact info, and social channels (public)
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
// @desc    Update platform fees, address, contacts & social links (admin only)
// @access  Protected
router.put('/', protect, async (req, res, next) => {
  try {
    const {
      gymFee,
      monthlyFee,
      description,
      address,
      email,
      phone,
      whatsapp,
      facebookUrl,
      instagramUrl,
      youtubeUrl,
      twitterUrl,
      tiktokUrl,
      linkedinUrl,
    } = req.body;

    let settings = await GymSettings.findOne();
    if (!settings) {
      settings = new GymSettings({});
    }

    if (gymFee !== undefined) settings.gymFee = Math.max(0, Number(gymFee));
    if (monthlyFee !== undefined) settings.monthlyFee = Math.max(0, Number(monthlyFee));
    if (description !== undefined) settings.description = description;

    if (address !== undefined) settings.address = address;
    if (email !== undefined) settings.email = email;
    if (phone !== undefined) settings.phone = phone;
    if (whatsapp !== undefined) settings.whatsapp = whatsapp;

    if (facebookUrl !== undefined) settings.facebookUrl = String(facebookUrl).trim();
    if (instagramUrl !== undefined) settings.instagramUrl = String(instagramUrl).trim();
    if (youtubeUrl !== undefined) settings.youtubeUrl = String(youtubeUrl).trim();
    if (twitterUrl !== undefined) settings.twitterUrl = String(twitterUrl).trim();
    if (tiktokUrl !== undefined) settings.tiktokUrl = String(tiktokUrl).trim();
    if (linkedinUrl !== undefined) settings.linkedinUrl = String(linkedinUrl).trim();

    settings.updatedAt = Date.now();

    const saved = await settings.save();
    res.status(200).json({
      message: 'Platform settings updated successfully.',
      settings: saved,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

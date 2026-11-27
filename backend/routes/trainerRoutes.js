const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');
const Trainer = require('../models/Trainer');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../middleware/uploadMiddleware');

// Helper to delete uploaded image from disk
const deleteUploadedFile = (imageUrl) => {
  if (!imageUrl) return;
  const filename = path.basename(imageUrl);
  const filePath = path.join(__dirname, '..', 'uploads', filename);
  if (fs.existsSync(filePath)) {
    fs.unlink(filePath, (err) => {
      if (err) console.error(`Failed to delete file ${filePath}:`, err.message);
    });
  }
};

// @route   GET /api/trainers/all
// @desc    Get all trainers including inactive (admin only)
// @access  Protected
router.get('/all', protect, async (req, res, next) => {
  try {
    const trainers = await Trainer.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json(trainers);
  } catch (err) {
    next(err);
  }
});

// @route   GET /api/trainers
// @desc    Get all active trainers (public)
// @access  Public
router.get('/', async (req, res, next) => {
  try {
    const trainers = await Trainer.find({ isActive: true }).sort({ order: 1, createdAt: -1 });
    res.status(200).json(trainers);
  } catch (err) {
    next(err);
  }
});

// Helper to process certifications array and map any newly uploaded certImages
const processCertifications = (rawJson, certFiles = [], existingCerts = []) => {
  if (!rawJson) return undefined;
  const parsed = JSON.parse(rawJson);
  if (!Array.isArray(parsed)) return undefined;

  const nextCerts = parsed.map((c) => {
    let imageUrl = c.imageUrl || null;
    if (c.newFileIndex !== undefined && c.newFileIndex !== null && certFiles[c.newFileIndex]) {
      if (imageUrl && imageUrl.startsWith('/uploads/')) {
        deleteUploadedFile(imageUrl);
      }
      imageUrl = `/uploads/${certFiles[c.newFileIndex].filename}`;
    }
    return {
      name: c.name || '',
      issuingBody: c.issuingBody || '',
      year: c.year ? Number(c.year) : undefined,
      imageUrl,
    };
  });

  // Delete any old certificate images that are no longer referenced
  const retainedUrls = new Set(nextCerts.map((c) => c.imageUrl).filter(Boolean));
  (existingCerts || []).forEach((oldCert) => {
    if (oldCert.imageUrl && !retainedUrls.has(oldCert.imageUrl)) {
      deleteUploadedFile(oldCert.imageUrl);
    }
  });

  return nextCerts;
};

const trainerUpload = (req, res, next) => {
  upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'certImages', maxCount: 20 },
  ])(req, res, (err) => {
    if (err) return res.status(400).json({ message: err.message });
    next();
  });
};

// @route   POST /api/trainers
// @desc    Create a new trainer profile (with optional photo & certificate scans)
// @access  Protected
router.post(
  '/',
  protect,
  trainerUpload,
  async (req, res, next) => {
    try {
      const { name, specialty, experience, bio, phone, whatsapp, instagramUrl, order, isActive, title, tagline } = req.body;

      const certFiles = req.files?.certImages || [];
      const certificationsParsed = processCertifications(req.body.certifications, certFiles);
      const educationParsed = req.body.education ? JSON.parse(req.body.education) : undefined;
      const achievementsParsed = req.body.achievements ? JSON.parse(req.body.achievements) : undefined;

      if (!name || !specialty) {
        return res.status(400).json({ message: 'Name and specialty are required.' });
      }

      const profileFile = req.files?.image?.[0];
      const imageUrl = profileFile ? `/uploads/${profileFile.filename}` : null;

      const trainerData = {
        name,
        specialty,
        experience: experience || '5+ Years Experience',
        bio,
        imageUrl,
        phone,
        whatsapp: whatsapp || phone,
        instagramUrl,
        order: order !== undefined ? Number(order) : 0,
        isActive: isActive !== undefined ? isActive === 'true' || isActive === true : true,
      };

      if (title !== undefined) trainerData.title = title;
      if (tagline !== undefined) trainerData.tagline = tagline;
      if (certificationsParsed !== undefined) trainerData.certifications = certificationsParsed;
      if (educationParsed !== undefined) trainerData.education = educationParsed;
      if (achievementsParsed !== undefined) trainerData.achievements = achievementsParsed;

      const trainer = new Trainer(trainerData);

      const saved = await trainer.save();
      res.status(201).json(saved);
    } catch (err) {
      next(err);
    }
  }
);

// @route   PUT /api/trainers/:id
// @desc    Update a trainer profile (with optional photo & certificate scan replacements)
// @access  Protected
router.put(
  '/:id',
  protect,
  trainerUpload,
  async (req, res, next) => {
    try {
      const trainer = await Trainer.findById(req.params.id);
      if (!trainer) {
        return res.status(404).json({ message: 'Trainer profile not found.' });
      }

      const { name, specialty, experience, bio, phone, whatsapp, instagramUrl, order, isActive, title, tagline } = req.body;

      const certFiles = req.files?.certImages || [];
      const certificationsParsed = processCertifications(req.body.certifications, certFiles, trainer.certifications);
      const educationParsed = req.body.education ? JSON.parse(req.body.education) : undefined;
      const achievementsParsed = req.body.achievements ? JSON.parse(req.body.achievements) : undefined;

      const profileFile = req.files?.image?.[0];
      if (profileFile) {
        deleteUploadedFile(trainer.imageUrl);
        trainer.imageUrl = `/uploads/${profileFile.filename}`;
      }

      if (name !== undefined) trainer.name = name;
      if (specialty !== undefined) trainer.specialty = specialty;
      if (experience !== undefined) trainer.experience = experience;
      if (bio !== undefined) trainer.bio = bio;
      if (phone !== undefined) trainer.phone = phone;
      if (whatsapp !== undefined) trainer.whatsapp = whatsapp;
      if (instagramUrl !== undefined) trainer.instagramUrl = instagramUrl;
      if (order !== undefined) trainer.order = Number(order);
      if (isActive !== undefined) trainer.isActive = isActive === 'true' || isActive === true;
      if (title !== undefined) trainer.title = title;
      if (tagline !== undefined) trainer.tagline = tagline;
      if (certificationsParsed !== undefined) trainer.certifications = certificationsParsed;
      if (educationParsed !== undefined) trainer.education = educationParsed;
      if (achievementsParsed !== undefined) trainer.achievements = achievementsParsed;

      const updated = await trainer.save();
      res.status(200).json(updated);
    } catch (err) {
      next(err);
    }
  }
);

// @route   DELETE /api/trainers/:id
// @desc    Delete a trainer profile and remove photo + certificate scans from disk
// @access  Protected
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const trainer = await Trainer.findById(req.params.id);
    if (!trainer) {
      return res.status(404).json({ message: 'Trainer profile not found.' });
    }

    deleteUploadedFile(trainer.imageUrl);
    (trainer.certifications || []).forEach((c) => {
      if (c.imageUrl) deleteUploadedFile(c.imageUrl);
    });
    await trainer.deleteOne();

    res.status(200).json({ message: 'Trainer profile deleted successfully.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

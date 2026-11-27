const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../middleware/uploadMiddleware');

// @route   GET /api/courses
// @desc    Get all active courses (or all if admin)
// @access  Public
router.get('/', async (req, res, next) => {
  try {
    const { all } = req.query;
    const filter = all === 'true' ? {} : { isActive: true };
    const courses = await Course.find(filter).sort({ order: 1, createdAt: 1 });
    res.status(200).json(courses);
  } catch (err) {
    next(err);
  }
});

// @route   GET /api/courses/:id
// @desc    Get single course by ID
// @access  Public
router.get('/:id', async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }
    res.status(200).json(course);
  } catch (err) {
    next(err);
  }
});

// @route   POST /api/courses
// @desc    Create a new course (Admin only)
// @access  Protected
router.post('/', protect, upload.single('image'), async (req, res, next) => {
  try {
    const {
      title,
      code,
      level,
      duration,
      price,
      format,
      description,
      prerequisites,
      curriculum,
      certificationIssued,
      isPopular,
      isActive,
      order,
    } = req.body;

    if (!title || price === undefined) {
      return res.status(400).json({ message: 'Title and Price are required.' });
    }

    const curriculumArray = Array.isArray(curriculum)
      ? curriculum
      : typeof curriculum === 'string'
      ? curriculum.split('\n').map((c) => c.trim()).filter(Boolean)
      : [];

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const course = new Course({
      title,
      code: code ? code.toUpperCase() : undefined,
      level: level || 'Level 1 - Foundation',
      duration: duration || '6 Weeks (Hybrid)',
      price: Number(price),
      format: format || 'Hybrid (Online Theory + Onsite Practical)',
      description: description || '',
      prerequisites: prerequisites || 'Open to all aspiring trainers, coaches, and sports science enthusiasts.',
      curriculum: curriculumArray,
      certificationIssued: certificationIssued || 'Accredited Strength & Conditioning Coach Certificate',
      imageUrl,
      isPopular: isPopular === true || isPopular === 'true',
      isActive: isActive === undefined ? true : isActive === true || isActive === 'true',
      order: Number(order) || 0,
    });

    const saved = await course.save();
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
});

// @route   PUT /api/courses/:id
// @desc    Update a course (Admin only)
// @access  Protected
router.put('/:id', protect, upload.single('image'), async (req, res, next) => {
  try {
    const {
      title,
      code,
      level,
      duration,
      price,
      format,
      description,
      prerequisites,
      curriculum,
      certificationIssued,
      isPopular,
      isActive,
      order,
    } = req.body;

    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    if (title) course.title = title;
    if (code !== undefined) course.code = code ? code.toUpperCase() : '';
    if (level) course.level = level;
    if (duration) course.duration = duration;
    if (price !== undefined) course.price = Number(price);
    if (format) course.format = format;
    if (description !== undefined) course.description = description;
    if (prerequisites !== undefined) course.prerequisites = prerequisites;
    if (certificationIssued !== undefined) course.certificationIssued = certificationIssued;

    if (curriculum !== undefined) {
      course.curriculum = Array.isArray(curriculum)
        ? curriculum
        : typeof curriculum === 'string'
        ? curriculum.split('\n').map((c) => c.trim()).filter(Boolean)
        : [];
    }

    if (isPopular !== undefined) {
      course.isPopular = isPopular === true || isPopular === 'true';
    }
    if (isActive !== undefined) {
      course.isActive = isActive === true || isActive === 'true';
    }
    if (order !== undefined) {
      course.order = Number(order) || 0;
    }

    if (req.file) {
      course.imageUrl = `/uploads/${req.file.filename}`;
    }

    const updated = await course.save();
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
});

// @route   DELETE /api/courses/:id
// @desc    Delete a course (Admin only)
// @access  Protected
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }
    res.status(200).json({ message: 'Course deleted successfully.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

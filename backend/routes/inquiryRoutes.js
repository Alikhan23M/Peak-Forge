const express = require('express');
const router = express.Router();
const Inquiry = require('../models/Inquiry');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/inquiries
// @desc    Submit a public inquiry from the Contact section
// @access  Public
router.post('/', async (req, res, next) => {
  try {
    const { name, contact, category, message } = req.body;

    if (!name?.trim() || !contact?.trim() || !message?.trim()) {
      return res.status(400).json({
        message: 'Name, contact (WhatsApp or Email), and message are required.',
      });
    }

    const inquiry = await Inquiry.create({
      name: name.trim(),
      contact: contact.trim(),
      category: category?.trim() || 'Course Enrollment Inquiry',
      message: message.trim(),
    });

    res.status(201).json({
      message: 'Inquiry received successfully.',
      inquiry,
    });
  } catch (err) {
    next(err);
  }
});

// @route   GET /api/inquiries
// @desc    Get all inquiries sorted newest first (admin only)
// @access  Protected
router.get('/', protect, async (req, res, next) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.status(200).json(inquiries);
  } catch (err) {
    next(err);
  }
});

// @route   PATCH /api/inquiries/:id/status
// @desc    Update inquiry status (admin only)
// @access  Protected
router.patch('/:id/status', protect, async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowed = ['Unread', 'In Progress', 'Resolved'];
    if (!allowed.includes(status)) {
      return res.status(400).json({
        message: `status must be one of: ${allowed.join(', ')}`,
      });
    }

    const updated = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Inquiry not found.' });
    }

    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
});

// @route   DELETE /api/inquiries/:id
// @desc    Delete an inquiry (admin only)
// @access  Protected
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const deleted = await Inquiry.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Inquiry not found.' });
    }
    res.status(200).json({ message: 'Inquiry deleted successfully.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const Plan = require('../models/Plan');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/plans/all
// @desc    Get ALL plans including inactive (admin only)
// @access  Protected
// NOTE: This route must be defined BEFORE /:id to avoid "all" being treated as an id
router.get('/all', protect, async (req, res, next) => {
  try {
    const plans = await Plan.find().sort({ price: 1 });
    res.status(200).json(plans);
  } catch (err) {
    next(err);
  }
});

// @route   GET /api/plans
// @desc    Get all ACTIVE plans sorted by price (public)
// @access  Public
router.get('/', async (req, res, next) => {
  try {
    const plans = await Plan.find({ isActive: true }).sort({ price: 1 });
    res.status(200).json(plans);
  } catch (err) {
    next(err);
  }
});

// @route   POST /api/plans
// @desc    Create a new plan
// @access  Protected
router.post('/', protect, async (req, res, next) => {
  try {
    const { name, duration, price, features, isPopular, isActive } = req.body;

    if (!name || !duration || price === undefined) {
      return res.status(400).json({ message: 'Name, duration, and price are required.' });
    }

    const plan = new Plan({ name, duration, price, features, isPopular, isActive });
    const saved = await plan.save();
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
});

// @route   PUT /api/plans/:id
// @desc    Update a plan
// @access  Protected
router.put('/:id', protect, async (req, res, next) => {
  try {
    const { name, duration, price, features, isPopular, isActive } = req.body;

    const updated = await Plan.findByIdAndUpdate(
      req.params.id,
      { name, duration, price, features, isPopular, isActive },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Plan not found.' });
    }

    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
});

// @route   DELETE /api/plans/:id
// @desc    Delete a plan
// @access  Protected
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const deleted = await Plan.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Plan not found.' });
    }

    res.status(200).json({ message: 'Plan deleted successfully.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

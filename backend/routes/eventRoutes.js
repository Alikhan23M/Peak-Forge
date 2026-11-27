const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../middleware/uploadMiddleware');

// @route   GET /api/events
// @desc    Get all active events
// @access  Public
router.get('/', async (req, res, next) => {
  try {
    const { all } = req.query;
    const filter = all === 'true' ? {} : { isActive: true };
    const events = await Event.find(filter).sort({ createdAt: -1 });
    res.status(200).json(events);
  } catch (err) {
    next(err);
  }
});

// @route   GET /api/events/:id
// @desc    Get single event
// @access  Public
router.get('/:id', async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found.' });
    }
    res.status(200).json(event);
  } catch (err) {
    next(err);
  }
});

// @route   POST /api/events
// @desc    Create a new event (Admin only)
// @access  Protected
router.post('/', protect, upload.single('image'), async (req, res, next) => {
  try {
    const {
      title,
      eventType,
      date,
      time,
      venue,
      city,
      speaker,
      price,
      seatsTotal,
      seatsLeft,
      description,
      topics,
      isActive,
    } = req.body;

    if (!title || !date) {
      return res.status(400).json({ message: 'Title and Date are required.' });
    }

    const topicsArray = Array.isArray(topics)
      ? topics
      : typeof topics === 'string'
      ? topics.split('\n').map((t) => t.trim()).filter(Boolean)
      : [];

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const event = new Event({
      title,
      eventType: eventType || 'Workshop',
      date,
      time: time || '10:00 AM – 4:00 PM',
      venue: venue || 'PeakForge Academy Campus, Panjpir Swabi',
      city: city || 'Swabi',
      speaker: speaker || 'Academy Senior Faculty',
      price: price !== undefined ? Number(price) : 0,
      seatsTotal: seatsTotal ? Number(seatsTotal) : 30,
      seatsLeft: seatsLeft !== undefined ? Number(seatsLeft) : (seatsTotal ? Number(seatsTotal) : 30),
      description: description || '',
      topics: topicsArray,
      imageUrl,
      isActive: isActive === undefined ? true : isActive === true || isActive === 'true',
    });

    const saved = await event.save();
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
});

// @route   PUT /api/events/:id
// @desc    Update an event (Admin only)
// @access  Protected
router.put('/:id', protect, upload.single('image'), async (req, res, next) => {
  try {
    const {
      title,
      eventType,
      date,
      time,
      venue,
      city,
      speaker,
      price,
      seatsTotal,
      seatsLeft,
      description,
      topics,
      isActive,
    } = req.body;

    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found.' });
    }

    if (title) event.title = title;
    if (eventType) event.eventType = eventType;
    if (date) event.date = date;
    if (time) event.time = time;
    if (venue) event.venue = venue;
    if (city) event.city = city;
    if (speaker) event.speaker = speaker;
    if (price !== undefined) event.price = Number(price);
    if (seatsTotal !== undefined) event.seatsTotal = Number(seatsTotal);
    if (seatsLeft !== undefined) event.seatsLeft = Number(seatsLeft);
    if (description !== undefined) event.description = description;

    if (topics !== undefined) {
      event.topics = Array.isArray(topics)
        ? topics
        : typeof topics === 'string'
        ? topics.split('\n').map((t) => t.trim()).filter(Boolean)
        : [];
    }

    if (isActive !== undefined) {
      event.isActive = isActive === true || isActive === 'true';
    }

    if (req.file) {
      event.imageUrl = `/uploads/${req.file.filename}`;
    }

    const updated = await event.save();
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
});

// @route   DELETE /api/events/:id
// @desc    Delete an event (Admin only)
// @access  Protected
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found.' });
    }
    res.status(200).json({ message: 'Event deleted successfully.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

const express = require('express');
const Item = require('../models/Item');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// GET /api/items - public menu listing (supports basic "real-time" updates by polling)
router.get('/', async (req, res) => {
  try {
    const items = await Item.find({}).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/items - create item (admin-only in real app, here just protected)
router.post('/', protect, async (req, res) => {
  try {
    const { name, description, price, category, imageUrl } = req.body;

    const item = await Item.create({
      name,
      description,
      price,
      category,
      imageUrl
    });

    res.status(201).json(item);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/items/:id - update availability or details
router.patch('/:id', protect, async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.json(item);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

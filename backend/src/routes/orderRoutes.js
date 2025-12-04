const express = require('express');
const Order = require('../models/Order');
const Item = require('../models/Item');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/orders - create new order
router.post('/', protect, async (req, res) => {
  try {
    const { items } = req.body; // [{itemId, quantity}]

    if (!items || !items.length) {
      return res.status(400).json({ message: 'No items in order' });
    }

    const orderItems = [];
    let totalPrice = 0;

    for (const i of items) {
      const dbItem = await Item.findById(i.itemId);
      if (!dbItem) continue;

      const qty = i.quantity || 1;
      totalPrice += dbItem.price * qty;

      orderItems.push({
        item: dbItem._id,
        name: dbItem.name,
        quantity: qty,
        price: dbItem.price
      });
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalPrice
    });

    res.status(201).json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/orders/my - get logged-in user's order history
router.get('/my', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');

// POST /api/checkout
// For now this simulates a successful payment: creates order, optionally reduces stock.
router.post('/', async (req, res) => {
  try {
    const { items, total, customer } = req.body;
    if (!items || !items.length) return res.status(400).json({ success: false, message: 'Cart empty' });

    // Create order and mark paid (since this is dummy gateway)
    const order = new Order({ items, total, customer, status: 'paid' });
    await order.save();

    // OPTIONAL: decrement product stock (best-effort)
    for (const it of items) {
      if (!it.productId) continue;
      try {
        await Product.findByIdAndUpdate(it.productId, { $inc: { stock: -Math.max(0, it.qty || 1) }});
      } catch (e) {
        // ignore stock errors for now
        console.warn('Stock update failed for', it.productId);
      }
    }

    res.json({ success: true, orderId: order._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;

const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: String,
    price: Number,
    qty: Number,
    image: String
  }],
  total: Number,
  status: { type: String, default: "pending" }, // pending, paid, failed
  customer: {
    name: String,
    phone: String,
    address: String
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', OrderSchema);

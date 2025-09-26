const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    txnid: { type: String, required: true, unique: true },
    customer: {
      name: String,
      email: String,
      phone: String,
      address: {
        street1: String,
        street2: String,
        area: String,
        landmark: String,
        city: String,
        pincode: String,
      },
    },
    items: [
      {
        name: String,
        quantity: Number,
        price: Number,
      },
    ],
    total: Number,
    status: { type: String, default: "pending" }, // pending | success | failed
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);

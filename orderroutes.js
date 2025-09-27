// const express = require("express");
// const Order = require("./Order");

// const router = express.Router();

// // Get all orders (for dashboard)
// router.get("/orders", async (req, res) => {
//   try {
//     const orders = await Order.find().sort({ createdAt: -1 });
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch orders" });
//   }
// });

// // Get single order by txnid
// router.get("/orders/:txnid", async (req, res) => {
//   try {
//     const order = await Order.findOne({ txnid: req.params.txnid });
//     if (!order) return res.status(404).json({ error: "Order not found" });
//     res.json(order);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch order" });
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const Registration = require("./authmodel"); // use your model

// Get all
router.get("/api/registrations", async (req, res) => {
  const regs = await Registration.find();
  res.json(regs);
});

// Get one
router.get("/api/registrations/:id", async (req, res) => {
  const reg = await Registration.findById(req.params.id);
  res.json(reg);
});

// Create
router.post("/api/registrations", async (req, res) => {
  const newReg = await Registration.create(req.body);
  res.json(newReg);
});

// Update
router.put("/api/registrations/:id", async (req, res) => {
  const updated = await Registration.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// Delete
router.delete("/api/registrations/:id", async (req, res) => {
  await Registration.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;

const express = require("express");
const crypto = require("crypto");
const Order = require("./Order");

const router = express.Router();

const PAYU_KEY = "your_key_here";
const PAYU_SALT = "your_salt_here";
const PAYU_BASE_URL = "https://test.payu.in"; // use https://secure.payu.in for live

router.post("/payments/payu", async (req, res) => {
  try {
    const { customer, items, total } = req.body;
    console.log("Payment request received:", customer, items, total);

    const txnid = "txn_" + new Date().getTime();
    const amount = total.toFixed(2);
    const productinfo = "Pranverse Order";

    const surl = "http://localhost:3000/success";
    const furl = "http://localhost:3000/failure";

    const hashString = `${PAYU_KEY}|${txnid}|${amount}|${productinfo}|${customer.name}|${customer.email}|||||||||||${PAYU_SALT}`;
    const hash = crypto.createHash("sha512").update(hashString).digest("hex");

    const newOrder = new Order({
      txnid,
      customer,
      items,
      total,
      status: "pending",
    });
    await newOrder.save();
    console.log("Order saved:", newOrder);

    const payuForm = {
      action: `${PAYU_BASE_URL}/_payment`,
      fields: {
        key: PAYU_KEY,
        txnid,
        amount,
        productinfo,
        firstname: customer.name,
        email: customer.email,
        phone: customer.phone,
        surl,
        furl,
        hash,
      },
    };

    res.json({ payuForm });
  } catch (err) {
    console.error("Payment init error:", err);
    res.status(500).json({ error: "Payment initiation failed" });
  }
});
module.exports = router;

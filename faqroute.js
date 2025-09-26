const express = require("express");
const router = express.Router();
const { addFAQ, getFAQs, deleteFAQ } = require("./faqcontroller");

router.post("/faqs", addFAQ);
router.get("/faqs", getFAQs);
router.delete("/faqs/:id", deleteFAQ);

module.exports = router;

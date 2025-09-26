const faqModel = require("./faqmodel");

// Add new FAQ
const addFAQ = async (req, res) => {
  try {
    const { question, answer } = req.body;
    const faq = new faqModel({ question, answer });
    await faq.save();
    res.status(201).json({ message: "FAQ added successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to add FAQ" });
  }
};

// Get all FAQs
const getFAQs = async (req, res) => {
  try {
    const faqs = await faqModel.find();
    res.json({ data: faqs });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch FAQs" });
  }
};

// Delete FAQ
const deleteFAQ = async (req, res) => {
  try {
    const faq = await faqModel.findByIdAndDelete(req.params.id);
    if (!faq) return res.status(404).json({ error: "FAQ not found" });
    res.json({ message: "FAQ deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete FAQ" });
  }
};

module.exports = { addFAQ, getFAQs, deleteFAQ };

const express = require("express");
const router = express.Router();
const multer = require("multer");
const testimonialModel = require("./testimonialmodel");
const { addTestimonial, getTestimonials } = require("./testimonialcontroller");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "Images"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Routes
router.post("/testimonials", upload.single("image"), addTestimonial);
router.get("/testimonials", getTestimonials);
router.delete("/testimonials/:id", async (req, res) => {
  try {
    const id = req.params.id;

    if (!id || id.length !== 24) {
      return res.status(400).json({ error: "Invalid testimonial ID" });
    }

    const deletedTestimonial = await testimonialModel.findByIdAndDelete(id);

    if (!deletedTestimonial) {
      return res.status(404).json({ error: "Testimonial not found" });
    }

    res.json({ message: "Testimonial deleted successfully" });
  } catch (error) {
    console.error("Error deleting testimonial:", error);
    res.status(500).json({ error: "Failed to delete testimonial" });
  }
});

module.exports = router;

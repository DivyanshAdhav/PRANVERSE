const testimonialModel = require("./testimonialmodel");

// Add testimonial
const addTestimonial = async (req, res) => {
  try {
    const { name, text } = req.body;
    const image = req.file ? req.file.filename : null;
    if (!image) return res.status(400).send({ error: "Image is required" });

    const testimonial = new testimonialModel({ name, text, image });
    await testimonial.save();
    res.status(201).send({ message: "Testimonial added successfully" });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
};

// Get all testimonials
const getTestimonials = async (req, res) => {
  try {
    const testimonials = await testimonialModel.find();
    res.send({ data: testimonials });
  } catch (error) {
    res.status(500).send({ error: "Failed to fetch testimonials" });
  }
};

module.exports = { addTestimonial, getTestimonials };

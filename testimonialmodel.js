const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: false },
  text: { type: String, required: false },
  image: { type: String, required: true }
});

module.exports = mongoose.model("testimonial", testimonialSchema);

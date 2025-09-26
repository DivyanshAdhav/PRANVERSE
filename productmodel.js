const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
  name: String,
  description: String,
  price: String,
  images: [String], // multiple images
});

module.exports = mongoose.model("product", productSchema);

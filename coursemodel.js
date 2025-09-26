const mongoose = require('mongoose');

const courseSchema = mongoose.Schema({
  title: String,
  description: String,
  price: String,
  image: String
});

module.exports = mongoose.model('course', courseSchema);

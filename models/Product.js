const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  price: { type: Number, required: true },
  available: { type: Boolean, required: true, default: true },
});

module.exports = mongoose.model('Product', productSchema);

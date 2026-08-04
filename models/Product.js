const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  price: { type: Number, required: true },
  stockQty: { type: Number, required: true, default: 0 },
});

module.exports = mongoose.model('Product', productSchema);

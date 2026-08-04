const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String,
    quantity: Number,
    price: Number,
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    items: [orderItemSchema],
    totalAmount: { type: Number, required: true },
    receiptNumber: { type: String, required: true, unique: true },
    status: { type: String, default: 'created' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);

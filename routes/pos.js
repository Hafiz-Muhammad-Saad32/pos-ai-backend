const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Order = require('../models/Order');
const verifyApiKey = require('../middleware/auth');

// Every route below requires a valid x-api-key header
router.use(verifyApiKey);

/**
 * POST /api/check-stock
 * Body: { items: [{ name, quantity }] }
 * Used by the AI to check if requested items are in stock BEFORE creating an order.
 */
router.post('/check-stock', async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'items array is required' });
    }

    const result = [];

    for (const item of items) {
      const product = await Product.findOne({ name: item.name });

      if (!product) {
        result.push({ name: item.name, available: false, reason: 'not found' });
      } else if (product.stockQty < item.quantity) {
        result.push({
          name: item.name,
          available: false,
          reason: 'insufficient stock',
          stockQty: product.stockQty,
        });
      } else {
        result.push({
          name: item.name,
          available: true,
          price: product.price,
          stockQty: product.stockQty,
        });
      }
    }

    const allAvailable = result.every((r) => r.available);

    res.json({ success: true, allAvailable, items: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/**
 * POST /api/orders
 * Body: { items: [{ name, quantity }] }
 * Used by the AI AFTER the user confirms the order.
 * Deducts stock, creates the order, and returns receipt data.
 */
router.post('/orders', async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'items array is required' });
    }

    const orderItems = [];
    let totalAmount = 0;

    // Re-verify stock and deduct it (never trust the earlier check-stock call blindly)
    for (const item of items) {
      const product = await Product.findOne({ name: item.name });

      if (!product) {
        return res.status(400).json({ success: false, message: `Product not found: ${item.name}` });
      }
      if (product.stockQty < item.quantity) {
        return res.status(400).json({ success: false, message: `Insufficient stock for: ${item.name}` });
      }

      product.stockQty -= item.quantity;
      await product.save();

      orderItems.push({
        product: product._id,
        name: product.name,
        quantity: item.quantity,
        price: product.price,
      });

      totalAmount += product.price * item.quantity;
    }

    const receiptNumber = `RCPT-${Date.now()}`;

    const order = await Order.create({
      items: orderItems,
      totalAmount,
      receiptNumber,
    });

    res.status(201).json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

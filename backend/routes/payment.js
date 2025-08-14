const express = require('express');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const router = express.Router();
const Order = require('../models/Order'); // 👈 Required to update status

const razorpay = new Razorpay({
  key_id: 'rzp_test_RY6hTeSlqjmQvd',
  key_secret: '3J7Agm4ysIfzgmSebrHQtukp',
});

// ✅ Create Razorpay Order
router.post('/create-order', async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: amount * 100,
      currency: 'INR',
      payment_capture: 1,
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.error('Payment order creation failed:', error);
    res.status(500).json({ error: 'Payment order creation failed' });
  }
});

// ✅ Verify Razorpay Payment and Update Order Status
router.post('/verify', async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body;

  const sign = razorpay_order_id + '|' + razorpay_payment_id;
  const expectedSign = crypto
    .createHmac('sha256', razorpay.key_secret)
    .update(sign)
    .digest('hex');

  if (expectedSign === razorpay_signature) {
    try {
      // ✅ Find the most recent Accepted order (or you can enhance with additional matching info)
      const orderToUpdate = await Order.findOne({
        status: 'Accepted'
      }).sort({ createdAt: -1 }); // You can use razorpay_order_id mapping if needed

      if (orderToUpdate) {
        orderToUpdate.status = 'Received';
        await orderToUpdate.save();
        console.log('✅ Order marked as Received');
      }

      return res.json({ success: true, message: 'Payment verified and order updated' });
    } catch (err) {
      console.error("❌ Error updating order status:", err);
      return res.status(500).json({ success: false, message: 'Payment verified but order update failed' });
    }
  } else {
    return res.status(400).json({ success: false, message: 'Payment verification failed' });
  }
});

module.exports = router;

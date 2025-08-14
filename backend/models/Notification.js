const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Customer' },
  message: { type: String, required: true },
  productName: { type: String },
  quantity: { type: Number },
  price: { type: Number },
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer' },
  farmerName: { type: String },
  farmerPhone: { type: String },
  addressLine1: { type: String },
  addressLine2: { type: String },
  state: { type: String },
  pincode: { type: String },
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Notification', notificationSchema);

const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer', required: true },
  productName: { type: String, required: true },
  categoryName: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: false }, // total price = unit price * quantity
  customerAddress: { type: String, required: false }, // Full address for farmer view
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'Rejected', 'Received'],
    default: 'Pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  stockUpdated: {
  type: Boolean,
  default: false
}

});

module.exports = mongoose.model('Order', orderSchema);

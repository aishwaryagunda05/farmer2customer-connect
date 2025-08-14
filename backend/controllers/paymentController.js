const Inventory = require('../models/Inventory');
const Order = require('../models/Order');

const markOrderAsReceived = async (req, res) => {
  try {
    const { orderId, paymentId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.status === 'Received' && order.stockUpdated) {
      return res.status(400).json({ message: "Stock already updated for this order" });
    }

    // Update order status
    order.status = 'Received';
    order.paymentId = paymentId;

    const inventory = await Inventory.findOne({ farmerId: order.farmerId });
    if (!inventory) return res.status(400).json({ message: "Inventory not found for farmer" });

    const index = inventory.products.findIndex(p => p.productName === order.productName);

    if (index === -1) {
      return res.status(400).json({ message: "Product not found in inventory" });
    }

    // ✅ Deduct quantity
    inventory.products[index].quantity -= order.quantity;
    if (inventory.products[index].quantity < 0) inventory.products[index].quantity = 0;

    // ✅ Update total price
    inventory.products[index].totalPrice =
      inventory.products[index].quantity * inventory.products[index].pricePerUnit;

    await inventory.save();

    order.stockUpdated = true;
    await order.save();

    res.status(200).json({ message: "✅ Order marked as received and stock updated" });

  } catch (err) {
    console.error("❌ Error in markOrderAsReceived:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { markOrderAsReceived };

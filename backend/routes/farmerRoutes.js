const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const Farmer = require('../models/Farmer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Order = require('../models/Order');
const Notification = require('../models/Notification');
const Transaction = require('../models/Transaction');

   

const JWT_SECRET = process.env.JWT_SECRET ;

// ---------------- Farmer Registration ----------------
router.post('/register', upload.fields([
  { name: 'landDoc', maxCount: 1 },
  { name: 'landPhoto', maxCount: 1 }
]), async (req, res) => {
  try {
    const {
      fullName, email, password, mobile, aadhar,
      addressLine1, addressLine2, state, pincode
    } = req.body;

    const existing = await Farmer.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Farmer already registered. Please login.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newFarmer = new Farmer({
      fullName,
      email,
      password: hashedPassword,
      mobile,
      aadhar,
      addressLine1,
      addressLine2,
      state,
      pincode,
      landDoc: req.files['landDoc']?.[0]?.path || '',
      photoWithLand: req.files['landPhoto']?.[0]?.path || '',
    });

    await newFarmer.save();

    const token = jwt.sign(
      { id: newFarmer._id, email: newFarmer.email, role: 'farmer' },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    const { password: _, ...farmerData } = newFarmer.toObject();

    res.status(201).json({
      message: '✅ Farmer registered successfully!',
      token,
      role: 'farmer',
      farmer: farmerData,
    });

  } catch (err) {
    console.error('❌ Registration Error:', err);
    res.status(500).json({ error: '❌ Registration failed' });
  }
});


// ---------------- Farmer Login ----------------
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const farmer = await Farmer.findOne({ email });
    if (!farmer) {
      return res.status(404).json({ message: '❌ Farmer not found. Please register.' });
    }

    const isMatch = await bcrypt.compare(password, farmer.password);
    if (!isMatch) {
      return res.status(401).json({ message: '❌ Incorrect password' });
    }

    const token = jwt.sign(
      { id: farmer._id, email: farmer.email, role: 'farmer' },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    const { password: _, ...farmerData } = farmer.toObject();

    res.status(200).json({
      message: '✅ Login successful',
      token,
      role: 'farmer',
      farmer: farmerData,
    });

  } catch (err) {
    console.error('❌ Login Error:', err);
    res.status(500).json({ error: '❌ Login failed' });
  }
});


// ---------------- Get Farmer Orders ----------------
// ---------------- Get Farmer Orders ----------------
router.get('/farmer/orders', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded.role !== 'farmer') {
      return res.status(403).json({ message: "Access denied" });
    }

    // Import these at the top if not already:
    // const Inventory = require('../models/Inventory');

    // ✅ Fetch all orders for this farmer
    const orders = await Order.find({ farmerId: decoded.id }).populate('customerId', 'fullName addressLine1 district');

    const orderRequests = orders.filter(order => order.status === 'Pending');
    const confirmedOrders = orders.filter(order => order.status === 'Accepted');
    let receivedOrders = orders.filter(order => order.status === 'Received');

    // ✅ AUTO-DEDUCT STOCK (only for orders with stockUpdated = false)
    for (const order of receivedOrders) {
      if (!order.stockUpdated) {
        const inventoryItem = await require('../models/Inventory').findOne({
          farmerId: decoded.id,
          productName: order.productName
        });

        if (inventoryItem) {
          inventoryItem.quantity -= order.quantity;
          if (inventoryItem.quantity < 0) inventoryItem.quantity = 0;
          await inventoryItem.save();

          order.stockUpdated = true;
          await order.save();
        }
      }
    }

    // ✅ Re-fetch receivedOrders to reflect updated values
    receivedOrders = await Order.find({ farmerId: decoded.id, status: 'Received' }).populate('customerId', 'fullName addressLine1 district');

    res.json({ orderRequests, confirmedOrders, receivedOrders });

  } catch (err) {
    console.error("❌ Error fetching orders:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});



// ---------------- Accept Order ----------------
// ---------------- Accept Order ----------------
router.put('/orders/:id/accept', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded.role !== 'farmer') {
      return res.status(403).json({ message: "Access denied" });
    }

    const order = await Order.findById(req.params.id);
    if (!order || order.farmerId.toString() !== decoded.id) {
      return res.status(404).json({ message: "Order not found or unauthorized" });
    }

    order.status = 'Accepted';
    await order.save();

    const farmer = await Farmer.findById(order.farmerId).lean(); // use .lean() to get plain object
    if (!farmer) {
      return res.status(404).json({ message: "Farmer not found" });
    }

    // 🛠 Log to verify fields
    console.log("✅ Notification fields:", {
      productName: order.productName,
      quantity: order.quantity,
      price: order.price,
      farmerName: farmer.fullName,
      farmerPhone: farmer.mobile,
      addressLine1: farmer.addressLine1,
      addressLine2: farmer.addressLine2,
      state: farmer.state,
      pincode: farmer.pincode,
    });

    const notification = new Notification({
      userId: order.customerId,
      message: `Your order for ${order.productName} has been accepted by the farmer.`,
      productName: order.productName || "N/A",
      quantity: order.quantity || 0,
      price: order.price || 0,
      farmerId: farmer._id,
      farmerName: farmer.fullName || "N/A",
      farmerPhone: farmer.mobile || "N/A",
      addressLine1: farmer.addressLine1 || "N/A",
      addressLine2: farmer.addressLine2 || "N/A",
      state: farmer.state || "N/A",
      pincode: farmer.pincode || "N/A",
    });

    await notification.save();

    const io = req.app.get('socketio');
    const customerSocketId = global.onlineCustomersMap?.[order.customerId?.toString()];
    if (customerSocketId && io) {
      io.to(customerSocketId).emit('notification', {
        message: notification.message,
        productName: notification.productName,
        quantity: notification.quantity,
        price: notification.price,
        farmerId: notification.farmerId,
        farmerName: notification.farmerName,
        farmerPhone: notification.farmerPhone,
        addressLine1: notification.addressLine1,
        addressLine2: notification.addressLine2,
        state: notification.state,
        pincode: notification.pincode,
        createdAt: notification.createdAt
      });
    }

    res.json({ message: "✅ Order accepted and detailed notification sent to customer" });

  } catch (err) {
    console.error("❌ Error accepting order:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});


// ✅ ---------------- Farmer Profile Route ----------------
router.get('/profile', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded.role !== 'farmer') {
      return res.status(403).json({ message: "Access denied" });
    }

    const farmer = await Farmer.findById(decoded.id).select('-password');
    if (!farmer) {
      return res.status(404).json({ message: "Farmer not found" });
    }

    res.status(200).json(farmer);
  } catch (err) {
    console.error("❌ Error fetching farmer profile:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// In farmerRoutes.js
router.put('/profile/update', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET );

    if (decoded.role !== 'farmer') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const updated = await Farmer.findByIdAndUpdate(decoded.id, req.body, { new: true });
    res.status(200).json(updated);
  } catch (err) {
    console.error('Error updating farmer profile:', err.message);
    res.status(500).json({ message: 'Update failed' });
  }
});

// 🧾 Get all transactions for a farmer
router.get('/transactions', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded.role !== 'farmer') {
      return res.status(403).json({ message: "Access denied" });
    }

    const transactions = await Transaction.find({ farmerId: decoded.id }) .populate('customerId', 'fullName') .sort({ createdAt: -1 });

    res.status(200).json(transactions);
  } catch (err) {
    console.error("❌ Error fetching transactions:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;

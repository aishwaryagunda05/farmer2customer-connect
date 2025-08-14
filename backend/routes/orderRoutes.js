const express = require('express');
const router = express.Router();
const { markOrderAsReceived } = require('../controllers/orderController');
const verifyToken = require('../middlewares/verifyToken'); // ✅ correct path

router.post('/orders/mark-received', verifyToken, markOrderAsReceived);

module.exports = router;

const express = require('express');
const router = express.Router();
const axios = require('axios');

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

router.post('/', async (req, res) => {
  const userMessage = req.body.message;

  try {
    const openaiRes = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `
You are a helpful assistant for farmers who use a web platform to sell products like Fruits, Vegetables, Dry Fruits, and Grains to customers.

The farmer dashboard has the following features:
- Add/Update Inventory
- View Orders (Order Requests, Confirmed, Received)
- View Earnings
- Real-time Notifications
- Logout and Change Language options

To add inventory:
1. Go to Dashboard → Inventory
2. Select a Category (Fruits, Vegetables, Grains, Dry Fruits)
3. Choose a Subcategory (e.g., Seasonal Fruits)
4. Choose a Product (e.g., Mango)
5. Use + / - to set Quantity
6. Enter Price per Unit manually
7. Click "Save Inventory"

To manage orders:
- Order Requests: shows new incoming orders from customers.
- Confirmed Orders: shows accepted orders by the farmer.
- Received Orders: shows orders that have been delivered to the customer.

To check profits:
- Go to the "Profits" or "Earnings" page to view how much money you've earned.

Only farmers can log into this dashboard.

Reply in simple and friendly language.
`
          },
          {
            role: 'user',
            content: userMessage,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
      }
    );

    const reply = openaiRes.data.choices[0].message.content;
    res.json({ reply });
  } catch (err) {
    console.error('Chatbot error:', err);
    res.status(500).json({ reply: 'Sorry, something went wrong while talking to the assistant.' });
  }
});

module.exports = router;

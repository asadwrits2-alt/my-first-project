const express = require('express');
const Message = require('../models/Message');
const User = require('../models/User');
const { sendResponse, handleError } = require('../utils/helpers');

const router = express.Router();

// Webhook to receive WhatsApp messages
router.post('/webhook', async (req, res) => {
  try {
    const { From, Body, MessageSid } = req.body;

    // Extract phone number from WhatsApp format
    const phoneNumber = From.replace('whatsapp:', '');

    // Find user by phone number
    const user = await User.findOne({ phone: phoneNumber });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Create message record
    const message = new Message({
      senderId: user._id,
      recipientId: null, // Will be set by admin/teacher
      content: Body,
      channel: 'whatsapp',
      whatsappMessageId: MessageSid,
      messageType: 'text',
    });

    await message.save();

    // Send acknowledgment to Twilio
    res.status(200).json({ success: true, message: 'Message received' });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ success: false, message: 'Webhook processing failed' });
  }
});

// Get webhook status
router.get('/webhook/status', (req, res) => {
  res.json({ status: 'WhatsApp webhook is active' });
});

module.exports = router;

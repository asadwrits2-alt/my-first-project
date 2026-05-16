const Message = require('../models/Message');
const { sendResponse, handleError } = require('../utils/helpers');
const { sendWhatsAppMessage } = require('../utils/whatsapp');

const sendMessage = async (req, res) => {
  try {
    const { recipientId, content, channel = 'in-app' } = req.body;

    const message = new Message({
      senderId: req.user.id,
      recipientId,
      content,
      channel,
      messageType: 'text',
    });

    await message.save();

    if (channel === 'whatsapp') {
      const recipient = await require('../models/User').findById(recipientId);
      if (recipient?.phone) {
        const response = await sendWhatsAppMessage(recipient.phone, content);
        message.whatsappMessageId = response.sid;
        await message.save();
      }
    }

    sendResponse(res, 201, 'Message sent', message);
  } catch (error) {
    handleError(res, error);
  }
};

const getMessages = async (req, res) => {
  try {
    const { conversationWith } = req.query;
    const messages = await Message.find({
      $or: [
        { senderId: req.user.id, recipientId: conversationWith },
        { senderId: conversationWith, recipientId: req.user.id },
      ],
    })
      .populate('senderId', 'name')
      .populate('recipientId', 'name')
      .sort({ createdAt: 1 });

    sendResponse(res, 200, 'Messages retrieved', messages);
  } catch (error) {
    handleError(res, error);
  }
};

const markAsRead = async (req, res) => {
  try {
    const { messageId } = req.params;
    const message = await Message.findByIdAndUpdate(
      messageId,
      { isRead: true, readAt: new Date() },
      { new: true }
    );

    sendResponse(res, 200, 'Message marked as read', message);
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = { sendMessage, getMessages, markAsRead };

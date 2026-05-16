const twilio = require('../config/twilio');

const sendWhatsAppMessage = async (phoneNumber, message) => {
  try {
    const response = await twilio.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: `whatsapp:${phoneNumber}`,
      body: message,
    });
    return response;
  } catch (error) {
    console.error('WhatsApp error:', error);
    throw error;
  }
};

const sendWhatsAppTemplate = async (phoneNumber, templateName, variables = []) => {
  try {
    const response = await twilio.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: `whatsapp:${phoneNumber}`,
      contentSid: templateName,
      contentVariables: JSON.stringify(variables),
    });
    return response;
  } catch (error) {
    console.error('WhatsApp template error:', error);
    throw error;
  }
};

module.exports = { sendWhatsAppMessage, sendWhatsAppTemplate };

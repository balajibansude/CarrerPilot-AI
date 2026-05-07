const { getChatbotResponse } = require('../utils/chatbotEngine');

// @desc    Send message to chatbot
// @route   POST /api/chatbot/message
const sendMessage = async (req, res) => {
  try {
    const { message, conversationHistory } = req.body;

    if (!message || message.trim() === '') {
      return res.status(400).json({ success: false, message: 'Message cannot be empty' });
    }

    const result = await getChatbotResponse(message.trim(), conversationHistory || []);

    res.json({
      success: true,
      response: result.response,
      source: result.source,
      timestamp: new Date()
    });
  } catch (error) {
    console.error('Chatbot error:', error);
    res.status(500).json({
      success: false,
      message: 'Chatbot error. Please try again.',
      response: "I'm having trouble processing your request. Please try again!"
    });
  }
};

module.exports = { sendMessage };

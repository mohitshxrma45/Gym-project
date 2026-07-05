const ChatHistory = require('../models/ChatHistory');
const { generateAIResponse } = require('../utils/aiService');

exports.addMessage = async (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ message: 'Message text is required' });
  }
  try {
    const userEntry = await ChatHistory.create({ user: req.user._id, role: 'user', message });
    const aiText = await generateAIResponse(message);
    await ChatHistory.create({ user: req.user._id, role: 'assistant', message: aiText });
    res.json({ aiText });
  } catch (error) {
    // Fallback to mock AI response if DB is unavailable
    const aiText = await generateAIResponse(message);
    // Return mock chat history array for frontend compatibility
    res.json([
      { role: 'user', message },
      { role: 'assistant', message: aiText }
    ]);
  }
};

exports.getHistory = async (req, res) => {
  try {
    const history = await ChatHistory.find({ user: req.user._id }).sort({ createdAt: 1 });
    res.json(history);
  } catch (error) {
    // Fallback to mock chat history if DB is unavailable
    res.json([
      { role: 'user', message: 'Hi coach!' },
      { role: 'assistant', message: 'Hello! How can I help you with your fitness goals today?' }
    ]);
  }
};

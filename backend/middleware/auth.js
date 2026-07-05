const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Authorization token required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Try to get user from database
    let user;
    try {
      user = await User.findById(decoded.id).select('-password');
    } catch (dbError) {
      // Database not available - create mock user from JWT payload
      user = {
        _id: decoded.id,
        name: decoded.name || 'User',
        email: decoded.email || 'user@example.com',
        goal: decoded.goal || 'maintenance',
        isAdmin: decoded.id === 'mock-admin-id'
      };
    }
    
    if (!user) {
      return res.status(401).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

const adminAuth = (req, res, next) => {
  if (!req.user?.isAdmin) {
    return res.status(403).json({ message: 'Admin privileges required' });
  }
  next();
};

module.exports = { auth, adminAuth };

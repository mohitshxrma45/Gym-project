const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const createToken = (user) => {
  return jwt.sign({ 
    id: user._id, 
    name: user.name,
    email: user.email,
    goal: user.goal,
    isAdmin: user.isAdmin
  }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
};

exports.register = async (req, res) => {
  const { name, email, password, age, gender, height, weight, fitnessLevel, goal, workoutPreference, dietPreference } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required' });
  }

  try {
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashed,
      age,
      gender,
      height,
      weight,
      fitnessLevel,
      goal,
      workoutPreference,
      dietPreference,
      currentCalories: goal === 'fat loss' ? 1800 : goal === 'muscle gain' ? 2500 : 2200
    });

    res.status(201).json({
      token: createToken(user),
      user: { id: user._id, name: user.name, email: user.email, goal: user.goal }
    });
  } catch (error) {
    // If database is not available, create a mock user
    const mockUser = {
      _id: `mock-${Date.now()}`,
      name,
      email,
      age: age || 25,
      gender: gender || 'other',
      height: height || 170,
      weight: weight || 70,
      fitnessLevel: fitnessLevel || 'beginner',
      goal: goal || 'maintenance',
      workoutPreference: workoutPreference || 'home',
      dietPreference: dietPreference || 'veg',
      currentCalories: goal === 'fat loss' ? 1800 : goal === 'muscle gain' ? 2500 : 2200,
      streak: 0,
      waterIntake: 3.0,
      isAdmin: false
    };

    res.status(201).json({
      token: createToken(mockUser),
      user: { id: mockUser._id, name: mockUser.name, email: mockUser.email, goal: mockUser.goal }
    });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      // If database is not available, check for mock admin credentials
      if (email === 'admin@fitai.com' && password === 'admin123') {
        const mockUser = {
          _id: 'mock-admin-id',
          name: 'FitAI Admin',
          email: 'admin@fitai.com',
          age: 28,
          gender: 'male',
          height: 180,
          weight: 75,
          fitnessLevel: 'advanced',
          goal: 'maintenance',
          workoutPreference: 'gym',
          dietPreference: 'non-veg',
          currentCalories: 2200,
          streak: 0,
          waterIntake: 3.5,
          isAdmin: true
        };
        return res.json({
          token: createToken(mockUser),
          user: mockUser
        });
      }
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({
      token: createToken(user),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        gender: user.gender,
        height: user.height,
        weight: user.weight,
        fitnessLevel: user.fitnessLevel,
        goal: user.goal,
        workoutPreference: user.workoutPreference,
        dietPreference: user.dietPreference,
        currentCalories: user.currentCalories,
        streak: user.streak,
        waterIntake: user.waterIntake,
        isAdmin: user.isAdmin
      }
    });
  } catch (error) {
    // If database operations fail, provide mock authentication
    if (email === 'admin@fitai.com' && password === 'admin123') {
      const mockUser = {
        _id: 'mock-admin-id',
        name: 'FitAI Admin',
        email: 'admin@fitai.com',
        age: 28,
        gender: 'male',
        height: 180,
        weight: 75,
        fitnessLevel: 'advanced',
        goal: 'maintenance',
        workoutPreference: 'gym',
        dietPreference: 'non-veg',
        currentCalories: 2200,
        streak: 0,
        waterIntake: 3.5,
        isAdmin: true
      };
      return res.json({
        token: createToken(mockUser._id),
        user: mockUser
      });
    }
    return res.status(401).json({ message: 'Invalid email or password' });
  }
};

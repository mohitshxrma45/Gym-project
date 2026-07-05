const User = require('../models/User');

exports.getProfile = async (req, res) => {
  res.json(req.user);
};

exports.updateProfile = async (req, res) => {
  const updates = req.body;
  const allowed = ['name', 'age', 'gender', 'height', 'weight', 'fitnessLevel', 'goal', 'workoutPreference', 'dietPreference', 'currentCalories', 'waterIntake'];
  allowed.forEach((field) => {
    if (updates[field] !== undefined) {
      req.user[field] = updates[field];
    }
  });
  await req.user.save();
  res.json({ message: 'Profile updated', user: req.user });
};

exports.healthSnapshot = async (req, res) => {
  res.json({
    welcome: `Good to see you, ${req.user.name}`,
    currentGoal: req.user.goal,
    caloriesTarget: req.user.currentCalories,
    streak: req.user.streak,
    waterIntake: req.user.waterIntake
  });
};

const MealPlan = require('../models/MealPlan');
const { buildMealPlan } = require('../utils/aiService');

exports.getMealPlan = async (req, res) => {
  const latest = await MealPlan.findOne({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(latest || { message: 'No saved meal plan yet' });
};

exports.generateMealPlan = async (req, res) => {
  const { calories } = req.body;
  const plan = await buildMealPlan({
    goal: req.user.goal,
    weight: req.user.weight,
    dietPreference: req.user.dietPreference,
    calories: calories || req.user.currentCalories
  });
  const saved = await MealPlan.create({ user: req.user._id, ...plan });
  res.status(201).json(saved);
};

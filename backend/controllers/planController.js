const WorkoutPlan = require('../models/WorkoutPlan');
const { buildWorkoutPlan } = require('../utils/aiService');


exports.getWorkoutPlan = async (req, res) => {
  try {
    const latest = await WorkoutPlan.findOne({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(latest || { message: 'No saved workout plan yet' });
  } catch (error) {
    // Fallback to mock plan if DB is unavailable
    const { buildWorkoutPlan } = require('../utils/aiService');
    const plan = await buildWorkoutPlan({
      goal: req.user.goal,
      fitnessLevel: req.user.fitnessLevel,
      workoutPreference: req.user.workoutPreference
    });
    res.json(plan);
  }
};


exports.generateWorkoutPlan = async (req, res) => {
  const { buildWorkoutPlan } = require('../utils/aiService');
  try {
    const plan = await buildWorkoutPlan({
      goal: req.user.goal,
      fitnessLevel: req.user.fitnessLevel,
      workoutPreference: req.user.workoutPreference
    });
    const saved = await WorkoutPlan.create({ user: req.user._id, ...plan });
    res.status(201).json(saved);
  } catch (error) {
    // Fallback to mock plan if DB is unavailable
    const plan = await buildWorkoutPlan({
      goal: req.user.goal,
      fitnessLevel: req.user.fitnessLevel,
      workoutPreference: req.user.workoutPreference
    });
    res.status(201).json(plan);
  }
};

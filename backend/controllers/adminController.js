const User = require('../models/User');
const Exercise = require('../models/Exercise');
const Progress = require('../models/Progress');

exports.getUsers = async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
};

exports.getAnalytics = async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalProgress = await Progress.countDocuments();
  const mostPopularGoal = await User.aggregate([
    { $group: { _id: '$goal', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 1 }
  ]);
  const totalExercises = await Exercise.countDocuments();

  res.json({
    totalUsers,
    totalProgress,
    totalExercises,
    mostPopularGoal: mostPopularGoal[0]?._id || 'maintenance'
  });
};

exports.createExercise = async (req, res) => {
  const exercise = await Exercise.create(req.body);
  res.status(201).json(exercise);
};

exports.updateExercise = async (req, res) => {
  const exercise = await Exercise.findById(req.params.id);
  if (!exercise) return res.status(404).json({ message: 'Exercise not found' });
  Object.assign(exercise, req.body);
  await exercise.save();
  res.json(exercise);
};

exports.deleteExercise = async (req, res) => {
  await Exercise.findByIdAndDelete(req.params.id);
  res.json({ message: 'Exercise deleted' });
};

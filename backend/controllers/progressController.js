const Progress = require('../models/Progress');

exports.addProgress = async (req, res) => {
  const { weight, bodyFat, calories, workoutCompleted, date } = req.body;
  const progress = await Progress.create({
    user: req.user._id,
    weight,
    bodyFat,
    calories,
    workoutCompleted,
    date: date ? new Date(date) : Date.now()
  });
  res.status(201).json(progress);
};

exports.getProgress = async (req, res) => {
  const progress = await Progress.find({ user: req.user._id }).sort({ date: 1 });
  res.json(progress);
};

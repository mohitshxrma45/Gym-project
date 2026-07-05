const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  weight: { type: Number, required: true },
  bodyFat: { type: Number },
  calories: { type: Number },
  workoutCompleted: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Progress', progressSchema);

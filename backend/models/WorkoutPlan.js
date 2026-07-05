const mongoose = require('mongoose');

const workoutPlanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  planType: { type: String, required: true },
  schedule: [
    {
      day: { type: String },
      focus: { type: String },
      exercises: [{ type: String }]
    }
  ],
  notes: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('WorkoutPlan', workoutPlanSchema);

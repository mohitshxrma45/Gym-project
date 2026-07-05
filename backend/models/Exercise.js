const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  muscle: { type: String, required: true },
  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
  sets: { type: String, default: '3 x 12' },
  reps: { type: String, default: '12-15' },
  instructions: { type: String, required: true },
  equipment: { type: String, default: 'Bodyweight' },
  demoUrl: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Exercise', exerciseSchema);

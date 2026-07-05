const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  age: { type: Number, default: 25 },
  gender: { type: String, enum: ['male', 'female', 'other'], default: 'other' },
  height: { type: Number, default: 170 },
  weight: { type: Number, default: 70 },
  fitnessLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
  goal: { type: String, enum: ['fat loss', 'muscle gain', 'maintenance'], default: 'maintenance' },
  workoutPreference: { type: String, enum: ['home', 'gym'], default: 'gym' },
  dietPreference: { type: String, enum: ['veg', 'non-veg'], default: 'non-veg' },
  goalDetails: { type: String, default: 'Build a stronger body and stay consistent.' },
  currentCalories: { type: Number, default: 2000 },
  isAdmin: { type: Boolean, default: false },
  streak: { type: Number, default: 0 },
  waterIntake: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

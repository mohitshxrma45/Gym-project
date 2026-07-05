const mongoose = require('mongoose');

const mealPlanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  goal: { type: String, required: true },
  calories: { type: Number, required: true },
  nutritionNotes: { type: String },
  meals: [
    {
      name: { type: String },
      type: { type: String },
      items: [{ type: String }],
      protein: { type: Number }
    }
  ],
}, { timestamps: true });

module.exports = mongoose.model('MealPlan', mealPlanSchema);

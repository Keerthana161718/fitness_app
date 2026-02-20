const mongoose = require('mongoose');

const MealSchema = new mongoose.Schema({
  id: String,
  name: String,
  calories: Number,
});

const DietSchema = new mongoose.Schema({
  macros: { protein: Number, carbs: Number, fats: Number },
  meals: [MealSchema],
  intake: Number,
  goal: Number,
});

module.exports = mongoose.models.Diet || mongoose.model('Diet', DietSchema);

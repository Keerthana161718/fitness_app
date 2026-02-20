const mongoose = require('mongoose');

const AchievementSchema = new mongoose.Schema({ id: String, title: String });

const ProgressSchema = new mongoose.Schema({
  weight: Number,
  bodyFat: Number,
  muscleMass: Number,
  history: [Number],
  achievements: [AchievementSchema],
});

module.exports = mongoose.models.Progress || mongoose.model('Progress', ProgressSchema);

const mongoose = require('mongoose');

const WorkoutSchema = new mongoose.Schema({
  title: { type: String, required: true },
  desc: String,
  duration: String,
  calories: Number,
  level: String,
  tags: [String],
  featured: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.models.Workout || mongoose.model('Workout', WorkoutSchema);

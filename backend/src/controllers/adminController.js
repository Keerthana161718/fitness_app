const User = require('../models/User');
const Workout = require('../models/Workout');
const Diet = require('../models/Diet');
const Progress = require('../models/Progress');

exports.dashboard = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const workouts = await Workout.countDocuments();
    const diets = await Diet.countDocuments();
    const progress = await Progress.countDocuments();
    res.json({ users, workouts, diets, progress });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

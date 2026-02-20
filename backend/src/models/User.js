const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, default: 'Alex' },
  email: { type: String, index: true, sparse: true },
  password: { type: String },
  avatar: { type: String, default: null },
  caloriesToday: { type: Number, default: 0 },
  workoutsThisWeek: { type: Number, default: 0 },
  isAdmin: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  activeMinutes: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.models.User || mongoose.model('User', UserSchema);

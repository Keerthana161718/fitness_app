const User = require('../models/User');

const defaultUser = {
  name: 'Alex',
  avatar: null,
  caloriesToday: 1420,
  workoutsThisWeek: 4,
  activeMinutes: 85,
  streak: 6,
};

exports.get = async (req, res) => {
  try {
    // If middleware set req.userId from a token, return that user
    if (req.userId) {
      const u = await User.findById(req.userId).select('-password');
      if (u) return res.json(u);
    }

    // fallback: return first user or create default
    let user = await User.findOne().select('-password');
    if (!user) {
      user = await User.create(defaultUser);
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    // If updating authenticated user's profile
    if (req.userId) {
      const user = await User.findById(req.userId);
      if (!user) return res.status(404).json({ error: 'Not found' });
      Object.assign(user, req.body);
      await user.save();
      const obj = user.toObject();
      delete obj.password;
      return res.json(obj);
    }

    let user = await User.findOne();
    if (!user) {
      user = await User.create({ ...defaultUser, ...req.body });
    } else {
      Object.assign(user, req.body);
      await user.save();
    }
    const uobj = user.toObject();
    delete uobj.password;
    res.json(uobj);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

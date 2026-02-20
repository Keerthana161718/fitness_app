const Progress = require('../models/Progress');

const defaultProgress = {
  weight: 78,
  bodyFat: 18,
  muscleMass: 33,
  history: [80, 79, 78.5, 78, 77.5, 78],
  achievements: [{ id: 'a1', title: '7-Day Streak' }, { id: 'a2', title: '1000 kcal Burned' }],
};

exports.get = async (req, res) => {
  try {
    let p = await Progress.findOne();
    if (!p) p = await Progress.create(defaultProgress);
    res.json(p);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    let p = await Progress.findOne();
    if (!p) p = await Progress.create(req.body);
    else {
      Object.assign(p, req.body);
      await p.save();
    }
    res.json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

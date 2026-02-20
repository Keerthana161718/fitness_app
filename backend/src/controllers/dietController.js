const Diet = require('../models/Diet');

const defaultDiet = {
  macros: { protein: 85, carbs: 210, fats: 60 },
  meals: [
    { id: 'm1', name: 'Breakfast - Oats & Berries', calories: 420 },
    { id: 'm2', name: 'Lunch - Grilled Chicken Salad', calories: 560 },
    { id: 'm3', name: 'Snack - Protein Shake', calories: 220 },
    { id: 'm4', name: 'Dinner - Salmon & Veggies', calories: 520 },
  ],
  intake: 1700,
  goal: 2200,
};

exports.get = async (req, res) => {
  try {
    let diet = await Diet.findOne();
    if (!diet) diet = await Diet.create(defaultDiet);
    res.json(diet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    let diet = await Diet.findOne();
    if (!diet) diet = await Diet.create(req.body);
    else {
      Object.assign(diet, req.body);
      await diet.save();
    }
    res.json(diet);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

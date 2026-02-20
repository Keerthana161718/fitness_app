const jwt = require('jsonwebtoken');
const User = require('../models/User');

const jwtSecret = process.env.JWT_SECRET || 'dev_secret';

module.exports = async function (req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'Unauthorized' });
  const parts = auth.split(' ');
  if (parts.length !== 2) return res.status(401).json({ error: 'Unauthorized' });
  const token = parts[1];
  try {
    const payload = jwt.verify(token, jwtSecret);
    // Prefer DB verification when token includes user id
    if (payload.id) {
      const user = await User.findById(payload.id);
      if (!user || !user.isAdmin) return res.status(403).json({ error: 'Forbidden' });
      req.admin = true;
      req.userId = user._id;
      return next();
    }
    // Fallback to token-level isAdmin flag
    if (payload.isAdmin) {
      req.admin = true;
      return next();
    }
    return res.status(403).json({ error: 'Forbidden' });
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

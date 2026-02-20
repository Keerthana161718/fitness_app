const jwt = require('jsonwebtoken');

const jwtSecret = process.env.JWT_SECRET || 'dev_secret';

module.exports = function (req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return next();
  const parts = auth.split(' ');
  if (parts.length !== 2) return next();
  const scheme = parts[0];
  const token = parts[1];
  if (!/^Bearer$/i.test(scheme)) return next();
  try {
    const payload = jwt.verify(token, jwtSecret);
    req.userId = payload.id;
  } catch (err) {
    // ignore invalid token
  }
  return next();
};

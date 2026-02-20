const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const adminMiddleware = require('../middleware/isAdmin');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const adminController = require('../controllers/adminController');

const jwtSecret = process.env.JWT_SECRET || 'dev_secret';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || null;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || null;

// Admin login: try DB user with isAdmin=true first, then fall back to env vars if set.
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
  try {
    // Try DB-admin
    const adminUser = await User.findOne({ email, isAdmin: true });
    if (adminUser) {
      const ok = await bcrypt.compare(password, adminUser.password || '');
      if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
      const token = jwt.sign({ id: adminUser._id, isAdmin: true }, jwtSecret, { expiresIn: '7d' });
      const userObj = adminUser.toObject();
      delete userObj.password;
      return res.json({ token, admin: userObj });
    }

    // Fallback to env credentials if provided (convenience for first-time setup)
    if (ADMIN_EMAIL && ADMIN_PASSWORD) {
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        const token = jwt.sign({ isAdmin: true }, jwtSecret, { expiresIn: '7d' });
        return res.json({ token, admin: { email: ADMIN_EMAIL } });
      }
    }

    return res.status(401).json({ error: 'Invalid credentials' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get('/dashboard', adminMiddleware, adminController.dashboard);

module.exports = router;

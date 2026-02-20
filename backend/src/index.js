const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Seed a default admin user if none exists. You can override by setting
// ADMIN_EMAIL and ADMIN_PASSWORD in environment variables.
const seedAdminIfNeeded = async () => {
  try {
    const User = require('./models/User');
    const bcrypt = require('bcryptjs');
    const existing = await User.findOne({ isAdmin: true });
    if (existing) return; // don't overwrite existing admin

    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'adminpass';

    const hashed = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await User.create({ name: 'Admin', email: ADMIN_EMAIL, password: hashed, isAdmin: true });
    console.log('Seeded default admin user:', ADMIN_EMAIL);
  } catch (err) {
    console.warn('Failed to seed admin user:', err.message);
  }
};

const start = async () => {
  await connectDB();
  await seedAdminIfNeeded();

  // Routes
  app.use('/api/user', require('./routes/user'));
app.use('/api/workouts', require('./routes/workouts'));
app.use('/api/diet', require('./routes/diet'));
app.use('/api/progress', require('./routes/progress'));
app.use('/api/auth', require('./routes/auth'));
// Admin routes (login + dashboard)
  app.use('/api/admin', require('./routes/admin'));

  app.get('/', (req, res) => res.send({ status: 'ok', env: process.env.NODE_ENV || 'development' }));

  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
};

start().catch((err) => {
  console.error('Failed to start server', err);
  process.exit(1);
});

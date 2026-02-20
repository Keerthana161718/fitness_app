const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/userController');
const auth = require('../middleware/auth');

// If Authorization: Bearer <token> is provided, middleware will set req.userId
router.get('/', auth, ctrl.get);
router.put('/', auth, ctrl.update);

module.exports = router;

const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/progressController');

router.get('/', ctrl.get);
router.put('/', ctrl.update);

module.exports = router;

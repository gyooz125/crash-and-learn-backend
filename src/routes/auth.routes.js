// src/routes/auth.routes.js
const express = require('express');
const router = express.Router();
const auth = require('../controllers/auth.controller');
const { registerRules, loginRules } = require('../validators/auth.validator');

router.post('/register', registerRules, auth.register);
router.post('/login', loginRules, auth.login);
router.get('/me', require('../middlewares/auth.middleware'), auth.me);

module.exports = router;

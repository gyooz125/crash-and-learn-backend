// src/validators/task.validator.js
const { body, validationResult } = require('express-validator');

exports.createTask = [
  body('title').isLength({ min: 3 }),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  }
];

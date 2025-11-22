// src/routes/tasks.routes.js
const express = require('express');
const router = express.Router();
const tasks = require('../controllers/tasks.controller');
const auth = require('../middlewares/auth.middleware');
const { createTask } = require('../validators/task.validator');

router.get('/', tasks.list);
router.get('/:id', tasks.read);
router.post('/', auth, createTask, tasks.create);
router.put('/:id', auth, tasks.replace);
router.patch('/:id', auth, tasks.update);
router.delete('/:id', auth, tasks.remove);

module.exports = router;

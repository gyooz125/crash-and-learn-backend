// src/controllers/tasks.controller.js
const { Task, User } = require('../models');

exports.list = async (req, res, next) => {
  try {
    const tasks = await Task.findAll({ include: [{ model: User, as: 'owner', attributes: ['id','name','email'] }] });
    res.json({ success: true, data: tasks });
  } catch (err) { next(err); }
};

exports.read = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id, { include: [{ model: User, as: 'owner', attributes: ['id','name'] }] });
    if (!task) return res.status(404).json({ message: 'Not found' });
    res.json({ success: true, data: task });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const task = await Task.create({ title, description, userId: req.user.id });
    res.status(201).json({ success: true, data: task });
  } catch (err) { next(err); }
};

exports.replace = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    if (task.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await task.update(req.body);
    res.json({ success: true, data: task });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    if (task.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await task.update(req.body);
    res.json({ success: true, data: task });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    if (task.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await task.destroy();
    res.status(204).send();
  } catch (err) { next(err); }
};

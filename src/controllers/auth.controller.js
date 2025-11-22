// src/controllers/auth.controller.js
const bcrypt = require('bcrypt');
const { User } = require('../models');
const tokenService = require('../services/token.service');

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email sudah terdaftar' });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash });
    const { password: _p, ...data } = user.toJSON();
    res.status(201).json({ success: true, data });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Creds invalid' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: 'Creds invalid' });
    const token = tokenService.sign({ id: user.id, email: user.email });
    res.json({ success: true, token });
  } catch (err) { next(err); }
};

exports.me = async (req, res) => {
  res.json({ success: true, data: req.user });
};

// src/models/index.js
const sequelize = require('../config/db');
const User = require('./user.model');
const Task = require('./task.model');

async function sync() {
  await sequelize.sync({ alter: true });
  console.log('Database synced');
  process.exit(0);
}

if (require.main === module) sync();

module.exports = { sequelize, User, Task };

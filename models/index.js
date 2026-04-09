const { Sequelize } = require('sequelize');
const { defineUser } = require('./User');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'security_demo',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || 'root',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    logging: false,
  }
);

const User = defineUser(sequelize);

module.exports = { sequelize, User };

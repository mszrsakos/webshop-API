const sequelize = require('../db/sequelize');
const User = require('./user.model');
const Product = require('./product.model');
const Customer = require('./customer.model');

module.exports = {
  sequelize,
  User,
  Product,
  Customer,
};

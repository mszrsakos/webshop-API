const { DataTypes } = require('sequelize');
const sequelize = require('../db/sequelize');

const Customer = sequelize.define(
  'Customer',
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    phone: {
      type: DataTypes.STRING,
    },
    city: {
      type: DataTypes.STRING,
    },
    address: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: 'customers',
  }
);

module.exports = Customer;

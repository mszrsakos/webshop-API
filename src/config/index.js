const path = require('node:path');

require('dotenv').config({
  path: path.resolve(__dirname, '../../.env'),
});

const config = {
  port: Number(process.env.APP_PORT || 3000),
  database: {
    host: process.env.MYSQL_HOST,
    port: Number(process.env.MYSQL_PORT || 3306),
    name: process.env.MYSQL_DATABASE,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
  },
  bcryptRounds: Number(process.env.BCRYPT_ROUNDS || 10),
};

module.exports = config;

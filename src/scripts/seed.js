const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const config = require('../config');
const { sequelize, User, Product, Customer } = require('../models');

async function seedDatabase() {
  try {
    await sequelize.authenticate(); 

    const usersData = JSON.parse(
      fs.readFileSync(path.join(__dirname, '../../seed-data/users.json'), 'utf8')
    );
    const productsData = JSON.parse(
      fs.readFileSync(path.join(__dirname, '../../seed-data/products.json'), 'utf8')
    );
    const customersData = JSON.parse(
      fs.readFileSync(path.join(__dirname, '../../seed-data/customers.json'), 'utf8')
    );

    let createdUsers = 0;
    for (const user of usersData) {
      const hashedPassword = await bcrypt.hash(user.password, config.bcryptRounds);
      const [, created] = await User.findOrCreate({
        where: { email: user.email },
        defaults: {
          name: user.name,
          email: user.email,
          password: hashedPassword,
          role: user.role || 'user',
        },
      });
      if (created) createdUsers++;
    }

    let createdProducts = 0;
    for (const product of productsData) {
      const [, created] = await Product.findOrCreate({
        where: { name: product.name },
        defaults: product,
      });
      if (created) createdProducts++;
    }

    let createdCustomers = 0;
    for (const customer of customersData) {
      const [, created] = await Customer.findOrCreate({
        where: { email: customer.email },
        defaults: customer,
      });
      if (created) createdCustomers++;
    }

    console.log('Seed kész! Új sorok száma:');
    console.log(`- Users: ${createdUsers}`);
    console.log(`- Products: ${createdProducts}`);
    console.log(`- Customers: ${createdCustomers}`);
  } catch (error) {
    console.error('Hiba a seedelés során:', error);
  } finally {
    await sequelize.close();
  }
}

seedDatabase();
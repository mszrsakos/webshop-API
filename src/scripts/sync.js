const { sequelize } = require('../models');

async function syncDatabase() {
  try {
    await sequelize.authenticate();
    console.log('Sikeres adatbázis-kapcsolat.');
    await sequelize.sync({ alter: true });
    console.log('A táblák sikeresen létrejöttek / frissültek.');
  } catch (error) {
    console.error('Hiba a táblák szinkronizálása során:', error);
  } finally {
    await sequelize.close();
  }
}

syncDatabase();
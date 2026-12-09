const { Sequelize } = require('sequelize');
const getDatabaseConfig = require('../config/database');
const initModels = require('../database/models/initModels');

/**
 * Runs setup tasks 1–4: connect, define/associate models, and sync tables.
 * @param {{ force?: boolean }} [options]
 * @returns {Promise<{ sequelize: import('sequelize').Sequelize, models: { Author: any, Book: any } }>}
 */
async function runSetupTasks({ force = true } = {}) {
  const sequelize = new Sequelize(getDatabaseConfig());
  await sequelize.authenticate();
  console.log('Connected.');

  const models = initModels(sequelize);
  console.log('Defined Author and Book models and linked associations.');

  await sequelize.sync({ force });
  console.log('Synced database tables.');

  return { sequelize, models };
}

module.exports = runSetupTasks;

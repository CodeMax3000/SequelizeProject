const createConnection = require('../database/connection/createConnection');
const authenticateConnection = require('../database/connection/authenticateConnection');
const initModels = require('../database/models/initModels');
const syncTables = require('../database/schema/syncTables');

/**
 * Runs setup tasks 1–4: connect, define/associate models, and sync tables.
 * @param {{ force?: boolean }} [options]
 * @returns {Promise<{ sequelize: import('sequelize').Sequelize, models: { Author: any, Book: any } }>}
 */
async function runSetupTasks({ force = true } = {}) {
  const sequelize = createConnection();
  await authenticateConnection(sequelize);

  const models = initModels(sequelize);
  console.log('Defined Author and Book models and linked associations.');

  await syncTables(sequelize, { force });
  console.log('Synced database tables.');

  return { sequelize, models };
}

module.exports = runSetupTasks;

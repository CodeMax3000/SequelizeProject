const closeConnection = require('../database/connection/closeConnection');
const runSetupTasks = require('./runSetupTasks');
const runLibraryTasks = require('./runLibraryTasks');

/**
 * Runs the complete Book Library assignment from setup through cleanup.
 * @returns {Promise<void>}
 */
async function runAssignment() {
  const { sequelize, models } = await runSetupTasks({ force: true });
  try {
    await runLibraryTasks(sequelize, models);
  } finally {
    await closeConnection(sequelize);
  }
}

module.exports = runAssignment;

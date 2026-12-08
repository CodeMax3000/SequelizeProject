/**
 * Synchronizes all defined models with the SQLite database.
 * @param {import('sequelize').Sequelize} sequelize
 * @param {{ force?: boolean }} [options]
 * @returns {Promise<void>}
 */
async function syncTables(sequelize, { force = true } = {}) {
  await sequelize.sync({ force });
}

module.exports = syncTables;

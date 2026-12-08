const { Sequelize } = require('sequelize');
const getDatabaseConfig = require('../../config/database');

/**
 * Creates a Sequelize instance configured for library.sqlite.
 * @returns {Sequelize}
 */
function createConnection() {
  return new Sequelize(getDatabaseConfig());
}

module.exports = createConnection;

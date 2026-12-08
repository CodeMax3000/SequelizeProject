const path = require('path');

/**
 * Returns the Sequelize SQLite database configuration.
 * @returns {import('sequelize').Options}
 */
function getDatabaseConfig() {
  return {
    dialect: 'sqlite',
    storage: path.resolve(__dirname, '../../library.sqlite'),
    logging: false,
  };
}

module.exports = getDatabaseConfig;

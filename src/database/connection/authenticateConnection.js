/**
 * Verifies the database connection and logs status.
 * @param {import('sequelize').Sequelize} sequelize
 * @returns {Promise<void>}
 */
async function authenticateConnection(sequelize) {
  await sequelize.authenticate();
  console.log('Connected.');
}

module.exports = authenticateConnection;

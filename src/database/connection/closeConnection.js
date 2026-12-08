/**
 * Closes the Sequelize database connection.
 * @param {import('sequelize').Sequelize} sequelize
 * @returns {Promise<void>}
 */
async function closeConnection(sequelize) {
  await sequelize.close();
}

module.exports = closeConnection;

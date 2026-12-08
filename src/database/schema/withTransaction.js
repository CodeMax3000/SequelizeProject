/**
 * Executes a callback inside a managed Sequelize transaction.
 * @template T
 * @param {import('sequelize').Sequelize} sequelize
 * @param {(transaction: import('sequelize').Transaction) => Promise<T>} work
 * @returns {Promise<T>}
 */
async function withTransaction(sequelize, work) {
  return sequelize.transaction(work);
}

module.exports = withTransaction;

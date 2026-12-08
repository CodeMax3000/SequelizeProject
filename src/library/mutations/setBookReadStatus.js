const withTransaction = require('../../database/schema/withTransaction');

/**
 * Updates a book's read status inside a database transaction.
 * @param {import('sequelize').Sequelize} sequelize
 * @param {import('sequelize').ModelStatic<any>} Book
 * @param {number} id
 * @param {boolean} read
 * @returns {Promise<number>} Number of updated rows
 */
// CHANGE: Renamed from markBookAsRead and added the `read` parameter so one
// function handles both read (true) and unread (false) without duplicating
// transaction/update logic across separate files.
async function setBookReadStatus(sequelize, Book, id, read) {
  return withTransaction(sequelize, async (transaction) => {
    const [updatedCount] = await Book.update(
      // CHANGE: Parameterized `{ read }` instead of hardcoding `{ read: true }`.
      { read },
      { where: { id }, transaction }
    );
    return updatedCount;
  });
}

module.exports = setBookReadStatus;

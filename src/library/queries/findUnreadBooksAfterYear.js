const { Op } = require('sequelize');

/**
 * Finds unread books published strictly after the given year.
 * @param {import('sequelize').ModelStatic<any>} Book
 * @param {number} year
 * @returns {Promise<any[]>}
 */
async function findUnreadBooksAfterYear(Book, year) {
  return Book.findAll({
    where: {
      read: false,
      year: { [Op.gt]: year },
    },
    order: [['id', 'ASC']],
  });
}

module.exports = findUnreadBooksAfterYear;

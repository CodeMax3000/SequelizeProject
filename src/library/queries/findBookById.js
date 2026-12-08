/**
 * Fetches a single book by primary key, including its author.
 * @param {{ Book: import('sequelize').ModelStatic<any>, Author: import('sequelize').ModelStatic<any> }} models
 * @param {number} id
 * @returns {Promise<any | null>}
 */
async function findBookById({ Book, Author }, id) {
  return Book.findByPk(id, { include: Author });
}

module.exports = findBookById;

/**
 * Fetches all books along with their associated author.
 * @param {{ Book: import('sequelize').ModelStatic<any>, Author: import('sequelize').ModelStatic<any> }} models
 * @returns {Promise<any[]>}
 */
async function listBooksWithAuthors({ Book, Author }) {
  return Book.findAll({
    include: Author,
    order: [['id', 'ASC']],
  });
}

module.exports = listBooksWithAuthors;

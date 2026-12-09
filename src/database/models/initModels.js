const defineAuthor = require('./defineAuthor');
const defineBook = require('./defineBook');

/**
 * Initializes and associates all database models.
 * @param {import('sequelize').Sequelize} sequelize
 * @returns {{ Author: import('sequelize').ModelStatic<any>, Book: import('sequelize').ModelStatic<any> }}
 */
function initModels(sequelize) {
  const Author = defineAuthor(sequelize);
  const Book = defineBook(sequelize);

  Author.hasMany(Book, { foreignKey: 'AuthorId' });
  Book.belongsTo(Author, { foreignKey: 'AuthorId' });

  return { Author, Book };
}

module.exports = initModels;

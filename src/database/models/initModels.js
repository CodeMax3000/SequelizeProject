const defineAuthor = require('./defineAuthor');
const defineBook = require('./defineBook');
const associateModels = require('./associateModels');

/**
 * Initializes and associates all database models.
 * @param {import('sequelize').Sequelize} sequelize
 * @returns {{ Author: import('sequelize').ModelStatic<any>, Book: import('sequelize').ModelStatic<any> }}
 */
function initModels(sequelize) {
  const Author = defineAuthor(sequelize);
  const Book = defineBook(sequelize);
  associateModels({ Author, Book });
  return { Author, Book };
}

module.exports = initModels;

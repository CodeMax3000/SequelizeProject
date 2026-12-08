const withTransaction = require('../../database/schema/withTransaction');
const seedAuthors = require('./seedAuthors');
const seedBooks = require('./seedBooks');

/**
 * Seeds 2 authors and 4 books inside a single database transaction.
 * @param {import('sequelize').Sequelize} sequelize
 * @param {{ Author: import('sequelize').ModelStatic<any>, Book: import('sequelize').ModelStatic<any> }} models
 * @returns {Promise<{ authors: any[], books: any[] }>}
 */
async function seedLibrary(sequelize, { Author, Book }) {
  return withTransaction(sequelize, async (transaction) => {
    const authors = await seedAuthors(Author, transaction);
    const books = await seedBooks(Book, authors, transaction);
    return { authors, books };
  });
}

module.exports = seedLibrary;

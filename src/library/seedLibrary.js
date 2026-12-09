/**
 * Seeds 2 authors and 4 books inside a single database transaction.
 * @param {import('sequelize').Sequelize} sequelize
 * @param {{ Author: import('sequelize').ModelStatic<any>, Book: import('sequelize').ModelStatic<any> }} models
 * @returns {Promise<{ authors: any[], books: any[] }>}
 */
async function seedLibrary(sequelize, { Author, Book }) {
  return sequelize.transaction(async (transaction) => {
    const frankHerbert = await Author.create(
      { name: 'Frank Herbert' },
      { transaction }
    );
    const andyWeir = await Author.create(
      { name: 'Andy Weir' },
      { transaction }
    );

    const books = await Book.bulkCreate(
      [
        { title: 'Dune', year: 1965, AuthorId: frankHerbert.id },
        { title: 'Dune Messiah', year: 1969, AuthorId: frankHerbert.id },
        { title: 'The Martian', year: 2011, AuthorId: andyWeir.id },
        { title: 'Project Hail Mary', year: 2021, AuthorId: andyWeir.id },
      ],
      { transaction, validate: true }
    );

    return { authors: [frankHerbert, andyWeir], books };
  });
}

module.exports = seedLibrary;

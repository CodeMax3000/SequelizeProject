/**
 * Bulk-creates the initial four books for the seeded authors.
 * @param {import('sequelize').ModelStatic<any>} Book
 * @param {any[]} authors
 * @param {import('sequelize').Transaction} [transaction]
 * @returns {Promise<any[]>}
 */
async function seedBooks(Book, [frankHerbert, andyWeir], transaction) {
  return Book.bulkCreate(
    [
      { title: 'Dune', year: 1965, AuthorId: frankHerbert.id },
      { title: 'Dune Messiah', year: 1969, AuthorId: frankHerbert.id },
      { title: 'The Martian', year: 2011, AuthorId: andyWeir.id },
      { title: 'Project Hail Mary', year: 2021, AuthorId: andyWeir.id },
    ],
    { transaction, validate: true }
  );
}

module.exports = seedBooks;

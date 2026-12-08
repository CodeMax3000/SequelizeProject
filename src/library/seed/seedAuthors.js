/**
 * Creates the initial two authors inside an optional transaction.
 * @param {import('sequelize').ModelStatic<any>} Author
 * @param {import('sequelize').Transaction} [transaction]
 * @returns {Promise<[any, any]>}
 */
async function seedAuthors(Author, transaction) {
  const frankHerbert = await Author.create(
    { name: 'Frank Herbert' },
    { transaction }
  );
  const andyWeir = await Author.create(
    { name: 'Andy Weir' },
    { transaction }
  );

  return [frankHerbert, andyWeir];
}

module.exports = seedAuthors;

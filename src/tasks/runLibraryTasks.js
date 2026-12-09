const { Op } = require('sequelize');
const seedLibrary = require('../library/seedLibrary');
const formatBookLine = require('../output/formatBookLine');

/**
 * Runs assignment tasks 5–11 and bonus validation/transaction checks.
 * @param {import('sequelize').Sequelize} sequelize
 * @param {{ Author: import('sequelize').ModelStatic<any>, Book: import('sequelize').ModelStatic<any> }} models
 * @returns {Promise<void>}
 */
async function runLibraryTasks(sequelize, models) {
  const { Author, Book } = models;

  const { authors, books } = await seedLibrary(sequelize, models);
  console.log(`Seeded ${authors.length} authors and ${books.length} books.`);

  const dune = books[0];
  const projectHailMary = books[3];

  const allBooks = await Book.findAll({
    include: Author,
    order: [['year', 'ASC']],
  });
  for (const book of allBooks) {
    console.log(formatBookLine(book));
  }

  const firstBook = await Book.findByPk(dune.id, { include: Author });
  console.log(`Fetched by id ${dune.id}: ${formatBookLine(firstBook)}`);

  for (const [read, label] of [
    [true, 'read'],
    [false, 'unread'],
  ]) {
    await sequelize.transaction(async (transaction) => {
      await Book.update({ read }, { where: { id: dune.id }, transaction });
    });
    const updatedBook = await Book.findByPk(dune.id, { include: Author });
    console.log(`Marked as ${label}: ${formatBookLine(updatedBook)}`);
  }

  const unreadAfter2000 = await Book.findAll({
    where: {
      read: false,
      year: { [Op.gt]: 2000 },
    },
    order: [['year', 'ASC']],
  });
  console.log(
    'Unread after 2000:',
    unreadAfter2000.map((book) => book.title)
  );

  const [frankHerbert] = authors;
  const bookCount = await frankHerbert.countBooks();
  console.log(`${frankHerbert.name} has ${bookCount} books`);

  await Book.destroy({ where: { id: projectHailMary.id } });
  console.log(`Deleted book ${projectHailMary.id}`);

  let validationRejected = false;
  try {
    await Book.create({ title: '', year: 2024, AuthorId: frankHerbert.id });
  } catch (error) {
    validationRejected = true;
    console.log(`Validation rejected empty title: ${error.message}`);
  }
  if (!validationRejected) {
    throw new Error('Unexpectedly accepted empty title');
  }
}

module.exports = runLibraryTasks;

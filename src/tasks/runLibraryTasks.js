const seedLibrary = require('../library/seed/seedLibrary');
const listBooksWithAuthors = require('../library/queries/listBooksWithAuthors');
const findBookById = require('../library/queries/findBookById');
// CHANGE: Switched from markBookAsRead to setBookReadStatus so both read and
// unread updates use one parameterized mutation helper.
const setBookReadStatus = require('../library/mutations/setBookReadStatus');
const findUnreadBooksAfterYear = require('../library/queries/findUnreadBooksAfterYear');
const countAuthorBooks = require('../library/queries/countAuthorBooks');
const deleteBookById = require('../library/mutations/deleteBookById');
const rejectEmptyTitleBook = require('../library/mutations/rejectEmptyTitleBook');
const formatBookLine = require('../output/formatBookLine');
const printBookList = require('../output/printBookList');

/**
 * Runs assignment tasks 5–11 and bonus validation/transaction checks.
 * @param {import('sequelize').Sequelize} sequelize
 * @param {{ Author: import('sequelize').ModelStatic<any>, Book: import('sequelize').ModelStatic<any> }} models
 * @returns {Promise<void>}
 */
async function runLibraryTasks(sequelize, models) {
  const { authors, books } = await seedLibrary(sequelize, models);
  console.log(`Seeded ${authors.length} authors and ${books.length} books.`);

  const allBooks = await listBooksWithAuthors(models);
  printBookList(allBooks);

  const firstBook = await findBookById(models, 1);
  console.log(`Fetched by id 1: ${formatBookLine(firstBook)}`);

  // CHANGE: Pass `true` explicitly as the 4th argument to mark book 1 as read.
  await setBookReadStatus(sequelize, models.Book, 1, true);
  const updatedBook = await findBookById(models, 1);
  console.log(`Marked as read: ${formatBookLine(updatedBook)}`);

  // CHANGE: changed id from `0` (nonexistent)
  // to `1` while passing `false` to mark book 1 unread, and logged `updatedBook2`
  // with "Marked as unread" instead of re-logging `updatedBook`.
  await setBookReadStatus(sequelize, models.Book, 1, false);
  const updatedBook2 = await findBookById(models, 1);
  console.log(`Marked as unread: ${formatBookLine(updatedBook2)}`);

  const unreadAfter2000 = await findUnreadBooksAfterYear(models.Book, 2000);
  console.log(
    'Unread after 2000:',
    unreadAfter2000.map((book) => book.title)
  );

  const [frankHerbert] = authors;
  const bookCount = await countAuthorBooks(frankHerbert);
  console.log(`${frankHerbert.name} has ${bookCount} books`);

  const targetBookId = 4;
  await deleteBookById(models.Book, targetBookId);
  console.log(`Deleted book ${targetBookId}`);

  const validation = await rejectEmptyTitleBook(models.Book, frankHerbert.id);
  if (!validation.rejected) {
    throw new Error(validation.message);
  }
  console.log(`Validation rejected empty title: ${validation.message}`);
}

module.exports = runLibraryTasks;

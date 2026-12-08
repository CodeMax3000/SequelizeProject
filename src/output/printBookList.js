const formatBookLine = require('./formatBookLine');

/**
 * Prints each book in the list with its author and status.
 * @param {any[]} books
 */
function printBookList(books) {
  for (const book of books) {
    console.log(formatBookLine(book));
  }
}

module.exports = printBookList;

/**
 * Formats a book record with its author and read status.
 * @param {{ title: string, year: number, read: boolean, Author?: { name: string } }} book
 * @returns {string}
 */
function formatBookLine(book) {
  const authorName = book.Author ? book.Author.name : 'Unknown Author';
  const status = book.read ? 'read' : 'unread';
  return `${book.title} by ${authorName} (${book.year}) - ${status}`;
}

module.exports = formatBookLine;

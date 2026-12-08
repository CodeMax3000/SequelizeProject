/**
 * Counts how many books belong to the given author instance.
 * @param {any} author
 * @returns {Promise<number>}
 */
async function countAuthorBooks(author) {
  return author.countBooks();
}

module.exports = countAuthorBooks;

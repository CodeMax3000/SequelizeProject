/**
 * Verifies that creating a book with an empty title fails validation.
 * @param {import('sequelize').ModelStatic<any>} Book
 * @param {number} authorId
 * @returns {Promise<{ rejected: boolean, message: string }>}
 */
async function rejectEmptyTitleBook(Book, authorId) {
  try {
    await Book.create({ title: '', year: 2024, AuthorId: authorId });
    return { rejected: false, message: 'Unexpectedly accepted empty title' };
  } catch (error) {
    return { rejected: true, message: error.message };
  }
}

module.exports = rejectEmptyTitleBook;

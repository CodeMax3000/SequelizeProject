/**
 * Deletes a book by primary key.
 * @param {import('sequelize').ModelStatic<any>} Book
 * @param {number} id
 * @returns {Promise<number>} Number of deleted rows
 */
async function deleteBookById(Book, id) {
  return Book.destroy({ where: { id } });
}

module.exports = deleteBookById;

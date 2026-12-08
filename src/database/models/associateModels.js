/**
 * Associates Author and Book models (one-to-many).
 * @param {{ Author: import('sequelize').ModelStatic<any>, Book: import('sequelize').ModelStatic<any> }} models
 */
function associateModels({ Author, Book }) {
  Author.hasMany(Book);
  Book.belongsTo(Author);
}

module.exports = associateModels;

const { DataTypes } = require('sequelize');

/**
 * Defines the Book model with title validation and default unread state.
 *
 * The Books table is not a file in this project. PostgreSQL stores it inside
 * the running database server, in the database named by src/config/database.js
 * (default: "library" on 127.0.0.1:5432). This file only describes that table
 * so Sequelize can create it with sync().
 *
 * Attribute order is the column order. `id` is a UUID (same idea as a GUID):
 * Sequelize generates a version-4 UUID in Node when a book is inserted, then
 * stores that value in PostgreSQL. `AuthorId` is declared next so it is the
 * second column, immediately after the primary key.
 * @param {import('sequelize').Sequelize} sequelize
 * @returns {import('sequelize').ModelStatic<import('sequelize').Model>}
 */
function defineBook(sequelize) {
  return sequelize.define('Book', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    AuthorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    read: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  });
}

module.exports = defineBook;

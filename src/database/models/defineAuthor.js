const { DataTypes } = require('sequelize');

/**
 * Defines the Author model.
 * @param {import('sequelize').Sequelize} sequelize
 * @returns {import('sequelize').ModelStatic<import('sequelize').Model>}
 */
function defineAuthor(sequelize) {
  return sequelize.define('Author', {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
  });
}

module.exports = defineAuthor;

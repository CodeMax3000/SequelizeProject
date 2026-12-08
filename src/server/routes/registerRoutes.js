const createGetBooksRoute = require('./getBooksRoute');

/**
 * Registers HTTP routes on the Express application.
 * @param {import('express').Express} app
 * @param {{ Author: import('sequelize').ModelStatic<any>, Book: import('sequelize').ModelStatic<any> }} models
 */
function registerRoutes(app, models) {
  app.get('/books', createGetBooksRoute(models));
}

module.exports = registerRoutes;

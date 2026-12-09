const express = require('express');
const createGetBooksRoute = require('./routes/getBooksRoute');

/**
 * Creates and configures the Express application.
 * @param {{ Author: import('sequelize').ModelStatic<any>, Book: import('sequelize').ModelStatic<any> }} models
 * @returns {import('express').Express}
 */
function createApp(models) {
  const app = express();
  app.set('json spaces', 2);
  app.use(express.json());
  app.get('/books', createGetBooksRoute(models));
  return app;
}

module.exports = createApp;

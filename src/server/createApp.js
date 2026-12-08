const express = require('express');
const registerRoutes = require('./routes/registerRoutes');

/**
 * Creates and configures the Express application.
 * @param {{ Author: import('sequelize').ModelStatic<any>, Book: import('sequelize').ModelStatic<any> }} models
 * @returns {import('express').Express}
 */
function createApp(models) {
  const app = express();
  app.set('json spaces', 2);
  app.use(express.json());
  registerRoutes(app, models);
  return app;
}

module.exports = createApp;

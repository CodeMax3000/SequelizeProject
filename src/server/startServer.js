const runSetupTasks = require('../tasks/runSetupTasks');
const seedLibrary = require('../library/seedLibrary');
const createApp = require('./createApp');

/**
 * Connects to the database, ensures data exists, and starts the Express server.
 * @returns {Promise<{ server: import('http').Server, sequelize: import('sequelize').Sequelize }>}
 */
async function startServer() {
  const { sequelize, models } = await runSetupTasks({ force: false });

  if ((await models.Author.count()) === 0) {
    await seedLibrary(sequelize, models);
  }

  const app = createApp(models);
  const port =
    process.env.PORT !== undefined && process.env.PORT !== ''
      ? Number(process.env.PORT)
      : 3000;

  const server = await new Promise((resolve) => {
    const listener = app.listen(port, () => {
      console.log(`Server listening on http://localhost:${port}`);
      resolve(listener);
    });
  });

  return { server, sequelize };
}

module.exports = startServer;

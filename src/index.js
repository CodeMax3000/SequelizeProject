const runSetupTasks = require('./tasks/runSetupTasks');
const runLibraryTasks = require('./tasks/runLibraryTasks');

async function main() {
  const { sequelize, models } = await runSetupTasks({ force: true });
  try {
    await runLibraryTasks(sequelize, models);
  } finally {
    await sequelize.close();
  }
}

main().catch((error) => {
  console.error('Assignment failed:', error);
  process.exitCode = 1;
});

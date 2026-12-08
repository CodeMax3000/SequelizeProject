const startServer = require('./server/startServer');

startServer().catch((error) => {
  console.error('Server failed to start:', error);
  process.exitCode = 1;
});

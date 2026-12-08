const runAssignment = require('./tasks/runAssignment');

runAssignment().catch((error) => {
  console.error('Assignment failed:', error);
  process.exitCode = 1;
});

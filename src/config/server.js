/**
 * Returns the HTTP server configuration.
 * @returns {{ port: number }}
 */
function getServerConfig() {
  const port =
    process.env.PORT !== undefined && process.env.PORT !== ''
      ? Number(process.env.PORT)
      : 3000;
  return { port };
}

module.exports = getServerConfig;

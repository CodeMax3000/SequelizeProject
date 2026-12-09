/**
 * Returns the Sequelize PostgreSQL database configuration.
 * @returns {import('sequelize').Options}
 */
function getDatabaseConfig() {
  return {
    dialect: 'postgres',
    host: process.env.PGHOST || '127.0.0.1',
    port: Number(process.env.PGPORT) || 5432,
    database: process.env.PGDATABASE || 'library',
    username: process.env.PGUSER || 'postgres',
    password: process.env.PGPASSWORD || undefined,
    logging: false,
  };
}

module.exports = getDatabaseConfig;

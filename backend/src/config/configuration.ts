/**
 * Centralised configuration loader.
 * Reads from process.env and exposes a typed config object.
 */
export default () => ({
  port: parseInt(process.env.PORT, 10) || 3941,
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_DATABASE || 'clouddream_engine',
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT, 10) || 6379,
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'please-change-me',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },
});

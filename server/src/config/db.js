const mysql = require('mysql2/promise');
const schemaStatements = require('./schema');

let pool;

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function runSchemaBootstrap(connectionPool) {
  for (const statement of schemaStatements) {
    // eslint-disable-next-line no-await-in-loop
    await connectionPool.query(statement);
  }
}

async function connectDB() {
  if (pool) {
    return pool;
  }

  const {
    DB_HOST = '127.0.0.1',
    DB_PORT = 3306,
    DB_USER = 'root',
    DB_PASSWORD = '',
    DB_NAME,
    DB_CONNECT_RETRIES = 8,
    DB_CONNECT_RETRY_DELAY_MS = 1500
  } = process.env;

  if (!DB_NAME) {
    throw new Error('DB_NAME is missing');
  }

  const retryableCodes = new Set([
    'ECONNREFUSED',
    'ETIMEDOUT',
    'ECONNRESET',
    'PROTOCOL_CONNECTION_LOST'
  ]);

  const maxAttempts = Number(DB_CONNECT_RETRIES) || 1;
  const retryDelayMs = Number(DB_CONNECT_RETRY_DELAY_MS) || 1000;
  let bootstrapConnection;
  let lastError;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      // eslint-disable-next-line no-await-in-loop
      bootstrapConnection = await mysql.createConnection({
        host: DB_HOST,
        port: Number(DB_PORT),
        user: DB_USER,
        password: DB_PASSWORD,
        charset: 'utf8mb4'
      });
      break;
    } catch (error) {
      lastError = error;
      const canRetry = retryableCodes.has(error?.code) && attempt < maxAttempts;
      if (!canRetry) {
        throw error;
      }

      console.warn(
        `[DB] Connection attempt ${attempt}/${maxAttempts} failed (${error.code}). Retrying in ${retryDelayMs}ms...`
      );
      // eslint-disable-next-line no-await-in-loop
      await sleep(retryDelayMs);
    }
  }

  if (!bootstrapConnection) {
    const code = lastError?.code || 'UNKNOWN';
    throw new Error(
      `Unable to connect to MySQL after ${maxAttempts} attempts (${code}). Check DB_HOST/DB_PORT and ensure MySQL is running.`
    );
  }

  const safeDbName = String(DB_NAME).replace(/`/g, '');
  await bootstrapConnection.query(
    `CREATE DATABASE IF NOT EXISTS \`${safeDbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
  );
  await bootstrapConnection.end();

  pool = mysql.createPool({
    host: DB_HOST,
    port: Number(DB_PORT),
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: 'utf8mb4'
  });

  await pool.query('SELECT 1');
  await runSchemaBootstrap(pool);

  console.log('MySQL connected');
  return pool;
}

function getPool() {
  if (!pool) {
    throw new Error('Database pool is not initialized. Call connectDB() first.');
  }

  return pool;
}

module.exports = {
  connectDB,
  getPool
};

const bcrypt = require('bcryptjs');
const { getPool } = require('../config/db');
const { ROLES } = require('../constants/roles');

function normalizeUser(row, { includePassword = false } = {}) {
  if (!row) {
    return null;
  }

  const mapped = {
    id: row.id,
    _id: String(row.id),
    name: row.name,
    email: row.email,
    role: row.role,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };

  if (includePassword) {
    mapped.password = row.password;
  }

  return mapped;
}

async function findById(id, options = {}) {
  const pool = getPool();
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ? LIMIT 1', [id]);
  return normalizeUser(rows[0], options);
}

async function findByEmail(email, options = {}) {
  const pool = getPool();
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ? LIMIT 1', [
    String(email || '').toLowerCase()
  ]);

  return normalizeUser(rows[0], options);
}

async function create(payload) {
  const pool = getPool();
  const email = String(payload.email || '').toLowerCase();
  const hashedPassword = await bcrypt.hash(payload.password, 12);

  const [result] = await pool.query(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
    [payload.name, email, hashedPassword, payload.role || ROLES.ADMIN]
  );

  return findById(result.insertId);
}

function comparePassword(rawPassword, hashedPassword) {
  return bcrypt.compare(rawPassword, hashedPassword);
}

module.exports = {
  modelName: 'User',
  findById,
  findByEmail,
  create,
  comparePassword
};

const createCrudModel = require('./createCrudModel');
const { getPool } = require('../config/db');

const baseModel = createCrudModel({
  table: 'settings',
  modelName: 'Setting',
  fields: {
    id: 'id',
    key: 'key_name',
    value: 'value_json',
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  },
  jsonFields: ['value'],
  searchFields: ['key'],
  defaultSort: 'key'
});

async function findByKeys(keys = []) {
  if (!Array.isArray(keys) || !keys.length) {
    return [];
  }

  return baseModel.find({ key: keys }, { sort: 'key' });
}

async function upsert(key, value) {
  const pool = getPool();
  const serialized = JSON.stringify(value ?? {});

  await pool.query(
    `
      INSERT INTO settings (key_name, value_json)
      VALUES (?, ?)
      ON DUPLICATE KEY UPDATE value_json = VALUES(value_json), updated_at = CURRENT_TIMESTAMP
    `,
    [key, serialized]
  );

  return baseModel.findOne({ key });
}

module.exports = {
  ...baseModel,
  findByKeys,
  upsert
};

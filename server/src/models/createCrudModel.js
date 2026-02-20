const slugify = require('slugify');
const { getPool } = require('../config/db');

const SYSTEM_FIELDS = new Set(['id', '_id', 'createdAt', 'updatedAt']);

function parseJsonValue(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  if (Buffer.isBuffer(value)) {
    value = value.toString('utf8');
  }

  if (typeof value !== 'string') {
    return value;
  }

  try {
    return JSON.parse(value);
  } catch (_error) {
    return null;
  }
}

function stringifyJsonValue(value) {
  if (value === undefined) {
    return undefined;
  }

  if (value === null || value === '') {
    return null;
  }

  if (typeof value === 'string') {
    return value;
  }

  return JSON.stringify(value);
}

function createCrudModel(config) {
  const {
    table,
    modelName,
    fields,
    jsonFields = [],
    booleanFields = [],
    searchFields = [],
    defaultSort = '-createdAt',
    slugSourceField = null,
    slugField = 'slug'
  } = config;

  const jsonFieldSet = new Set(jsonFields);
  const booleanFieldSet = new Set(booleanFields);
  const fieldEntries = Object.entries(fields);
  const dbFieldToCamel = Object.entries(fields).reduce((acc, [camel, dbField]) => {
    acc[dbField] = camel;
    return acc;
  }, {});

  function toModel(row) {
    if (!row) {
      return null;
    }

    const mapped = {};
    for (const [dbField, value] of Object.entries(row)) {
      const camelField = dbFieldToCamel[dbField];
      if (!camelField) {
        continue;
      }

      let nextValue = value;
      if (jsonFieldSet.has(camelField)) {
        nextValue = parseJsonValue(value);
      }

      if (booleanFieldSet.has(camelField)) {
        nextValue = Boolean(value);
      }

      mapped[camelField] = nextValue;
    }

    mapped._id = String(mapped.id);
    return mapped;
  }

  function toDbPayload(payload = {}) {
    const dbPayload = {};

    for (const [camelField, dbField] of fieldEntries) {
      if (SYSTEM_FIELDS.has(camelField)) {
        continue;
      }

      if (!(camelField in payload)) {
        continue;
      }

      let value = payload[camelField];

      if (jsonFieldSet.has(camelField)) {
        value = stringifyJsonValue(value);
      }

      if (booleanFieldSet.has(camelField)) {
        value = value ? 1 : 0;
      }

      if (typeof value === 'string' && value.trim() === '' && camelField.endsWith('At')) {
        value = null;
      }

      dbPayload[dbField] = value;
    }

    if (slugSourceField && payload[slugSourceField]) {
      const slugDbField = fields[slugField] || slugField;
      dbPayload[slugDbField] = slugify(String(payload[slugSourceField]), {
        lower: true,
        strict: true
      });
    }

    return dbPayload;
  }

  function parseSort(sortInput, fallbackSort = defaultSort) {
    const rawSort = (sortInput || fallbackSort || '').trim();
    if (!rawSort) {
      return '';
    }

    const orderParts = [];
    const tokens = rawSort.split(/\s+/);

    for (const token of tokens) {
      const isDesc = token.startsWith('-');
      const camelField = isDesc ? token.slice(1) : token;
      const dbField = fields[camelField];

      if (!dbField) {
        continue;
      }

      orderParts.push(`${dbField} ${isDesc ? 'DESC' : 'ASC'}`);
    }

    if (!orderParts.length) {
      return '';
    }

    return `ORDER BY ${orderParts.join(', ')}`;
  }

  function buildWhereClause(where = {}) {
    const conditions = [];
    const params = [];

    for (const [camelField, value] of Object.entries(where || {})) {
      const dbField = fields[camelField];
      if (!dbField) {
        continue;
      }

      if (value === undefined) {
        continue;
      }

      if (value === null) {
        conditions.push(`${dbField} IS NULL`);
        continue;
      }

      if (jsonFieldSet.has(camelField)) {
        if (Array.isArray(value)) {
          if (!value.length) {
            continue;
          }

          const jsonConditions = value.map(() => {
            return `JSON_CONTAINS(COALESCE(${dbField}, JSON_ARRAY()), JSON_QUOTE(?))`;
          });

          value.forEach((item) => {
            params.push(item);
          });
          conditions.push(`(${jsonConditions.join(' OR ')})`);
          continue;
        }

        conditions.push(`JSON_CONTAINS(COALESCE(${dbField}, JSON_ARRAY()), JSON_QUOTE(?))`);
        params.push(value);
        continue;
      }

      if (Array.isArray(value)) {
        if (!value.length) {
          continue;
        }

        conditions.push(`${dbField} IN (${value.map(() => '?').join(', ')})`);
        params.push(
          ...value.map((item) => (booleanFieldSet.has(camelField) ? (item ? 1 : 0) : item))
        );
        continue;
      }

      conditions.push(`${dbField} = ?`);
      params.push(booleanFieldSet.has(camelField) ? (value ? 1 : 0) : value);
    }

    return {
      whereSql: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
      params
    };
  }

  async function find(filter = {}, options = {}) {
    const pool = getPool();
    const { sort, limit, offset } = options;

    const { whereSql, params } = buildWhereClause(filter);
    const sortSql = parseSort(sort);
    const limitSql = Number.isFinite(limit) ? 'LIMIT ?' : '';
    const offsetSql = Number.isFinite(offset) ? 'OFFSET ?' : '';

    const queryParams = [...params];
    if (Number.isFinite(limit)) {
      queryParams.push(Number(limit));
    }
    if (Number.isFinite(offset)) {
      queryParams.push(Number(offset));
    }

    const [rows] = await pool.query(
      `SELECT * FROM ${table} ${whereSql} ${sortSql} ${limitSql} ${offsetSql}`.trim(),
      queryParams
    );

    return rows.map(toModel);
  }

  async function findOne(filter = {}, options = {}) {
    const [row] = await find(filter, { ...options, limit: 1 });
    return row || null;
  }

  async function findById(id) {
    return findOne({ id });
  }

  async function create(payload = {}) {
    const pool = getPool();
    const dbPayload = toDbPayload(payload);
    const columns = Object.keys(dbPayload);

    if (!columns.length) {
      throw new Error(`No payload provided for ${modelName} create`);
    }

    const values = columns.map((column) => dbPayload[column]);
    const placeholders = columns.map(() => '?').join(', ');

    const [result] = await pool.query(
      `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${placeholders})`,
      values
    );

    return findById(result.insertId);
  }

  async function updateById(id, payload = {}) {
    const pool = getPool();
    const existing = await findById(id);
    if (!existing) {
      return null;
    }

    const dbPayload = toDbPayload(payload);
    const entries = Object.entries(dbPayload);

    if (!entries.length) {
      return existing;
    }

    const setClause = entries.map(([column]) => `${column} = ?`).join(', ');
    const values = entries.map(([, value]) => value);
    values.push(id);

    await pool.query(`UPDATE ${table} SET ${setClause} WHERE id = ?`, values);
    return findById(id);
  }

  async function deleteById(id) {
    const pool = getPool();
    const existing = await findById(id);
    if (!existing) {
      return null;
    }

    await pool.query(`DELETE FROM ${table} WHERE id = ?`, [id]);
    return existing;
  }

  async function count(filter = {}) {
    const pool = getPool();
    const { whereSql, params } = buildWhereClause(filter);
    const [rows] = await pool.query(
      `SELECT COUNT(*) AS total FROM ${table} ${whereSql}`.trim(),
      params
    );

    return Number(rows[0]?.total || 0);
  }

  async function list(options = {}) {
    const {
      page = 1,
      limit = 10,
      keyword = '',
      sort,
      searchFields: overrideSearchFields = searchFields,
      filter = {}
    } = options;

    const currentPage = Math.max(Number(page) || 1, 1);
    const currentLimit = Math.min(Math.max(Number(limit) || 10, 1), 100);
    const offset = (currentPage - 1) * currentLimit;

    const pool = getPool();
    const { whereSql, params } = buildWhereClause(filter);
    const searchableDbFields = (overrideSearchFields || [])
      .map((field) => ({ field, dbField: fields[field] }))
      .filter((entry) => Boolean(entry.dbField));

    let keywordSql = '';
    const keywordParams = [];

    if (keyword && searchableDbFields.length) {
      const loweredKeyword = `%${keyword.toLowerCase()}%`;
      keywordSql = searchableDbFields
        .map(({ field, dbField }) => {
          keywordParams.push(loweredKeyword);
          return jsonFieldSet.has(field)
            ? `LOWER(CAST(${dbField} AS CHAR)) LIKE ?`
            : `LOWER(${dbField}) LIKE ?`;
        })
        .join(' OR ');
    }

    let combinedWhere = whereSql;
    const combinedParams = [...params];

    if (keywordSql) {
      if (combinedWhere) {
        combinedWhere = `${combinedWhere} AND (${keywordSql})`;
      } else {
        combinedWhere = `WHERE (${keywordSql})`;
      }
      combinedParams.push(...keywordParams);
    }

    const sortSql = parseSort(sort);

    const [rows, countRows] = await Promise.all([
      pool.query(
        `SELECT * FROM ${table} ${combinedWhere} ${sortSql} LIMIT ? OFFSET ?`.trim(),
        [...combinedParams, currentLimit, offset]
      ),
      pool.query(`SELECT COUNT(*) AS total FROM ${table} ${combinedWhere}`.trim(), combinedParams)
    ]);

    const items = rows[0].map(toModel);
    const total = Number(countRows[0][0]?.total || 0);

    return {
      items,
      total,
      page: currentPage,
      limit: currentLimit,
      pages: Math.ceil(total / currentLimit)
    };
  }

  async function distinct(field, filter = {}) {
    const dbField = fields[field];
    if (!dbField) {
      return [];
    }

    if (jsonFieldSet.has(field)) {
      const rows = await find(filter);
      const values = new Set();

      rows.forEach((row) => {
        const candidate = row[field];
        if (Array.isArray(candidate)) {
          candidate.forEach((item) => values.add(item));
        } else if (candidate) {
          values.add(candidate);
        }
      });

      return [...values];
    }

    const pool = getPool();
    const { whereSql, params } = buildWhereClause(filter);
    const [rows] = await pool.query(
      `SELECT DISTINCT ${dbField} AS value FROM ${table} ${whereSql}`.trim(),
      params
    );

    return rows.map((row) => row.value).filter(Boolean);
  }

  return {
    modelName,
    fields,
    find,
    findOne,
    findById,
    create,
    updateById,
    deleteById,
    count,
    list,
    distinct
  };
}

module.exports = createCrudModel;

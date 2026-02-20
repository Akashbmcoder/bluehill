const asyncHandler = require('../../utils/asyncHandler');
const ApiError = require('../../utils/apiError');

const toArray = (value) => {
  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value === 'string') {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return value;
};

const normalizeBody = (body) => {
  const normalized = { ...body };

  ['categories', 'tags', 'highlights', 'keywords'].forEach((field) => {
    if (field in normalized) {
      normalized[field] = toArray(normalized[field]);
    }
  });

  ['isFeatured', 'isPinned'].forEach((field) => {
    if (field in normalized && typeof normalized[field] === 'string') {
      normalized[field] = normalized[field] === 'true';
    }
  });

  ['publishedAt', 'startDate', 'endDate', 'expiresAt'].forEach((field) => {
    if (field in normalized && normalized[field] === '') {
      normalized[field] = null;
    }
  });

  return normalized;
};

const buildCrudController = (Model, options = {}) => {
  const {
    searchFields = ['title', 'name'],
    defaultSort = '-createdAt',
    defaultFilter = {}
  } = options;

  const list = asyncHandler(async (req, res) => {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 100);
    const sort = req.query.sort || defaultSort;
    const keyword = (req.query.keyword || '').trim();

    const result = await Model.list({
      page,
      limit,
      sort,
      keyword,
      searchFields,
      filter: defaultFilter
    });

    res.json({
      success: true,
      data: result.items,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        pages: result.pages
      }
    });
  });

  const getOne = asyncHandler(async (req, res) => {
    const item = await Model.findById(req.params.id);
    if (!item) {
      throw new ApiError(404, `${Model.modelName} not found`);
    }

    res.json({ success: true, data: item });
  });

  const create = asyncHandler(async (req, res) => {
    const payload = normalizeBody(req.body);
    const item = await Model.create(payload);
    res.status(201).json({ success: true, data: item });
  });

  const update = asyncHandler(async (req, res) => {
    const payload = normalizeBody(req.body);
    const item = await Model.updateById(req.params.id, payload);

    if (!item) {
      throw new ApiError(404, `${Model.modelName} not found`);
    }

    res.json({ success: true, data: item });
  });

  const remove = asyncHandler(async (req, res) => {
    const item = await Model.deleteById(req.params.id);
    if (!item) {
      throw new ApiError(404, `${Model.modelName} not found`);
    }

    res.json({ success: true, message: `${Model.modelName} deleted` });
  });

  return {
    list,
    getOne,
    create,
    update,
    remove
  };
};

module.exports = {
  buildCrudController
};

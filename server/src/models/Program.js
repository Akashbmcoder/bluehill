const createCrudModel = require('./createCrudModel');

module.exports = createCrudModel({
  table: 'programs',
  modelName: 'Program',
  fields: {
    id: 'id',
    title: 'title',
    slug: 'slug',
    level: 'level',
    summary: 'summary',
    description: 'description',
    highlights: 'highlights',
    heroImage: 'hero_image',
    isFeatured: 'is_featured',
    sortOrder: 'sort_order',
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  },
  jsonFields: ['highlights'],
  booleanFields: ['isFeatured'],
  searchFields: ['title', 'summary', 'level'],
  defaultSort: 'sortOrder title',
  slugSourceField: 'title'
});

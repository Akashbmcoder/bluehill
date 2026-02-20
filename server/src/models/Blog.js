const createCrudModel = require('./createCrudModel');

module.exports = createCrudModel({
  table: 'blogs',
  modelName: 'Blog',
  fields: {
    id: 'id',
    title: 'title',
    slug: 'slug',
    excerpt: 'excerpt',
    content: 'content',
    coverImage: 'cover_image',
    categories: 'categories',
    tags: 'tags',
    status: 'status',
    publishedAt: 'published_at',
    seo: 'seo',
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  },
  jsonFields: ['categories', 'tags', 'seo'],
  searchFields: ['title', 'excerpt', 'categories'],
  defaultSort: '-publishedAt',
  slugSourceField: 'title'
});

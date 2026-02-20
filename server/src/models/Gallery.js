const createCrudModel = require('./createCrudModel');

module.exports = createCrudModel({
  table: 'gallery',
  modelName: 'Gallery',
  fields: {
    id: 'id',
    title: 'title',
    imageUrl: 'image_url',
    altText: 'alt_text',
    category: 'category',
    publishedAt: 'published_at',
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  },
  searchFields: ['title', 'category'],
  defaultSort: '-publishedAt'
});

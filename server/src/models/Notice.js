const createCrudModel = require('./createCrudModel');

module.exports = createCrudModel({
  table: 'notices',
  modelName: 'Notice',
  fields: {
    id: 'id',
    title: 'title',
    body: 'body',
    category: 'category',
    attachmentUrl: 'attachment_url',
    isPinned: 'is_pinned',
    expiresAt: 'expires_at',
    publishedAt: 'published_at',
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  },
  booleanFields: ['isPinned'],
  searchFields: ['title', 'body', 'category'],
  defaultSort: '-isPinned -publishedAt'
});

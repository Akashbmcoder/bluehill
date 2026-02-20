const createCrudModel = require('./createCrudModel');

module.exports = createCrudModel({
  table: 'events',
  modelName: 'Event',
  fields: {
    id: 'id',
    title: 'title',
    slug: 'slug',
    description: 'description',
    startDate: 'start_date',
    endDate: 'end_date',
    location: 'location',
    heroImage: 'hero_image',
    isFeatured: 'is_featured',
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  },
  booleanFields: ['isFeatured'],
  searchFields: ['title', 'location'],
  defaultSort: 'startDate',
  slugSourceField: 'title'
});

const createCrudModel = require('./createCrudModel');

module.exports = createCrudModel({
  table: 'testimonials',
  modelName: 'Testimonial',
  fields: {
    id: 'id',
    name: 'name',
    designation: 'designation',
    message: 'message',
    rating: 'rating',
    avatar: 'avatar',
    isFeatured: 'is_featured',
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  },
  booleanFields: ['isFeatured'],
  searchFields: ['name', 'designation', 'message'],
  defaultSort: '-createdAt'
});

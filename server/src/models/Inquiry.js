const createCrudModel = require('./createCrudModel');

module.exports = createCrudModel({
  table: 'inquiries',
  modelName: 'Inquiry',
  fields: {
    id: 'id',
    type: 'type',
    name: 'name',
    email: 'email',
    phone: 'phone',
    message: 'message',
    program: 'program',
    status: 'status',
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  },
  searchFields: ['name', 'email', 'program', 'message'],
  defaultSort: '-createdAt'
});

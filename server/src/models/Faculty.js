const createCrudModel = require('./createCrudModel');

module.exports = createCrudModel({
  table: 'faculty',
  modelName: 'Faculty',
  fields: {
    id: 'id',
    name: 'name',
    designation: 'designation',
    department: 'department',
    bio: 'bio',
    photo: 'photo',
    email: 'email',
    phone: 'phone',
    displayOrder: 'display_order',
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  },
  searchFields: ['name', 'designation', 'department'],
  defaultSort: 'displayOrder name'
});

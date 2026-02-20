const createCrudModel = require('./createCrudModel');

module.exports = createCrudModel({
  table: 'admissions',
  modelName: 'Admission',
  fields: {
    id: 'id',
    studentName: 'student_name',
    parentName: 'parent_name',
    email: 'email',
    phone: 'phone',
    program: 'program',
    grade: 'grade',
    address: 'address',
    message: 'message',
    status: 'status',
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  },
  searchFields: ['studentName', 'parentName', 'email', 'program'],
  defaultSort: '-createdAt'
});

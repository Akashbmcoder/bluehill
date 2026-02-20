const { buildCrudController } = require('./crudFactory');
const Program = require('../../models/Program');
const Blog = require('../../models/Blog');
const Event = require('../../models/Event');
const Gallery = require('../../models/Gallery');
const Testimonial = require('../../models/Testimonial');
const Faculty = require('../../models/Faculty');
const Notice = require('../../models/Notice');
const Inquiry = require('../../models/Inquiry');
const Admission = require('../../models/Admission');

module.exports = {
  programs: buildCrudController(Program, {
    searchFields: ['title', 'summary', 'level'],
    defaultSort: 'sortOrder title'
  }),
  blogs: buildCrudController(Blog, {
    searchFields: ['title', 'excerpt', 'categories'],
    defaultSort: '-publishedAt'
  }),
  events: buildCrudController(Event, {
    searchFields: ['title', 'location'],
    defaultSort: 'startDate'
  }),
  gallery: buildCrudController(Gallery, {
    searchFields: ['title', 'category'],
    defaultSort: '-publishedAt'
  }),
  testimonials: buildCrudController(Testimonial, {
    searchFields: ['name', 'designation', 'message'],
    defaultSort: '-createdAt'
  }),
  faculty: buildCrudController(Faculty, {
    searchFields: ['name', 'designation', 'department'],
    defaultSort: 'displayOrder'
  }),
  notices: buildCrudController(Notice, {
    searchFields: ['title', 'body', 'category'],
    defaultSort: '-isPinned -publishedAt'
  }),
  inquiries: buildCrudController(Inquiry, {
    searchFields: ['name', 'email', 'program', 'message'],
    defaultSort: '-createdAt'
  }),
  admissions: buildCrudController(Admission, {
    searchFields: ['studentName', 'parentName', 'email', 'program'],
    defaultSort: '-createdAt'
  })
};

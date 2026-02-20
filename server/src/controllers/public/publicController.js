const asyncHandler = require('../../utils/asyncHandler');
const ApiError = require('../../utils/apiError');
const Program = require('../../models/Program');
const Blog = require('../../models/Blog');
const Event = require('../../models/Event');
const Gallery = require('../../models/Gallery');
const Testimonial = require('../../models/Testimonial');
const Faculty = require('../../models/Faculty');
const Notice = require('../../models/Notice');
const Setting = require('../../models/Setting');

const listPrograms = asyncHandler(async (_req, res) => {
  const data = await Program.find({}, { sort: 'sortOrder title' });
  res.json({ success: true, data });
});

const getProgramBySlug = asyncHandler(async (req, res) => {
  const data = await Program.findOne({ slug: req.params.slug });

  if (!data) {
    throw new ApiError(404, 'Program not found');
  }

  res.json({ success: true, data });
});

const listBlogs = asyncHandler(async (req, res) => {
  const category = (req.query.category || '').trim();
  const filter = { status: 'published' };
  if (category) {
    filter.categories = category;
  }

  const [data, categories] = await Promise.all([
    Blog.find(filter, { sort: '-publishedAt' }),
    Blog.distinct('categories', { status: 'published' })
  ]);

  res.json({ success: true, data, categories: categories.filter(Boolean) });
});

const getBlogBySlug = asyncHandler(async (req, res) => {
  const data = await Blog.findOne({ slug: req.params.slug, status: 'published' });

  if (!data) {
    throw new ApiError(404, 'Blog not found');
  }

  res.json({ success: true, data });
});

const listEvents = asyncHandler(async (_req, res) => {
  const data = await Event.find({}, { sort: 'startDate' });
  res.json({ success: true, data });
});

const listGallery = asyncHandler(async (_req, res) => {
  const data = await Gallery.find({}, { sort: '-publishedAt' });
  res.json({ success: true, data });
});

const listTestimonials = asyncHandler(async (_req, res) => {
  const data = await Testimonial.find({ isFeatured: true }, { sort: '-createdAt' });
  res.json({ success: true, data });
});

const listFaculty = asyncHandler(async (_req, res) => {
  const data = await Faculty.find({}, { sort: 'displayOrder name' });
  res.json({ success: true, data });
});

const listNotices = asyncHandler(async (_req, res) => {
  const now = Date.now();
  const data = (await Notice.find({}, { sort: '-isPinned -publishedAt' })).filter((notice) => {
    if (!notice.expiresAt) {
      return true;
    }

    return new Date(notice.expiresAt).getTime() >= now;
  });

  res.json({ success: true, data });
});

const home = asyncHandler(async (_req, res) => {
  const [settings, programs, testimonials, blogs, notices] = await Promise.all([
    Setting.findByKeys(['home.hero', 'home.about', 'home.cta']),
    Program.find({ isFeatured: true }, { sort: 'sortOrder title', limit: 6 }),
    Testimonial.find({ isFeatured: true }, { sort: '-createdAt', limit: 6 }),
    Blog.find({ status: 'published' }, { sort: '-publishedAt', limit: 3 }),
    Notice.find({}, { sort: '-isPinned -publishedAt', limit: 20 })
  ]);

  const activeNotices = notices
    .filter((notice) => !notice.expiresAt || new Date(notice.expiresAt).getTime() >= Date.now())
    .slice(0, 5);

  const sections = settings.reduce((acc, item) => {
    acc[item.key] = item.value;
    return acc;
  }, {});

  res.json({
    success: true,
    data: {
      sections,
      programs,
      testimonials,
      blogs,
      notices: activeNotices
    }
  });
});

module.exports = {
  home,
  listPrograms,
  getProgramBySlug,
  listBlogs,
  getBlogBySlug,
  listEvents,
  listGallery,
  listTestimonials,
  listFaculty,
  listNotices
};

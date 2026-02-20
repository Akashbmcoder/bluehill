const asyncHandler = require('../../utils/asyncHandler');
const Inquiry = require('../../models/Inquiry');
const Blog = require('../../models/Blog');
const Program = require('../../models/Program');
const Event = require('../../models/Event');

const overview = asyncHandler(async (_req, res) => {
  const [inquiryCount, blogCount, programCount, eventCount, recentMessages] = await Promise.all([
    Inquiry.count(),
    Blog.count(),
    Program.count(),
    Event.count(),
    Inquiry.find({}, { sort: '-createdAt', limit: 5 })
  ]);

  res.json({
    success: true,
    data: {
      totals: {
        inquiries: inquiryCount,
        blogs: blogCount,
        programs: programCount,
        events: eventCount
      },
      recentMessages
    }
  });
});

module.exports = {
  overview
};

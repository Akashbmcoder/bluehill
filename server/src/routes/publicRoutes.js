const express = require('express');
const {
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
} = require('../controllers/public/publicController');
const {
  submitContactInquiry,
  submitAdmissionInquiry
} = require('../controllers/public/inquiryController');

const router = express.Router();

router.get('/home', home);
router.get('/programs', listPrograms);
router.get('/programs/:slug', getProgramBySlug);
router.get('/blogs', listBlogs);
router.get('/blogs/:slug', getBlogBySlug);
router.get('/events', listEvents);
router.get('/gallery', listGallery);
router.get('/testimonials', listTestimonials);
router.get('/faculty', listFaculty);
router.get('/notices', listNotices);

router.post('/inquiries/contact', submitContactInquiry);
router.post('/inquiries/admission', submitAdmissionInquiry);

module.exports = router;

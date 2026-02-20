const express = require('express');
const auth = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');
const upload = require('../middlewares/upload');
const { ROLES } = require('../constants/roles');
const resources = require('../controllers/admin/resourcesController');
const { overview } = require('../controllers/admin/dashboardController');
const { getHomeSettings, updateHomeSettings } = require('../controllers/admin/settingsController');
const { uploadImage } = require('../controllers/admin/uploadController');

const router = express.Router();

const createResourceRouter = (controller) => {
  const resourceRouter = express.Router();

  resourceRouter.get('/', controller.list);
  resourceRouter.get('/:id', controller.getOne);
  resourceRouter.post('/', controller.create);
  resourceRouter.put('/:id', controller.update);
  resourceRouter.delete('/:id', controller.remove);

  return resourceRouter;
};

router.use(auth, authorize(ROLES.ADMIN, ROLES.EDITOR));

router.get('/dashboard/overview', overview);

router.get('/settings/home', getHomeSettings);
router.put('/settings/home', updateHomeSettings);

router.post('/uploads/image', upload.single('image'), uploadImage);

router.use('/programs', createResourceRouter(resources.programs));
router.use('/blogs', createResourceRouter(resources.blogs));
router.use('/events', createResourceRouter(resources.events));
router.use('/gallery', createResourceRouter(resources.gallery));
router.use('/testimonials', createResourceRouter(resources.testimonials));
router.use('/faculty', createResourceRouter(resources.faculty));
router.use('/notices', createResourceRouter(resources.notices));
router.use('/inquiries', createResourceRouter(resources.inquiries));
router.use('/admissions', createResourceRouter(resources.admissions));

module.exports = router;

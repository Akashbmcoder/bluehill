const asyncHandler = require('../../utils/asyncHandler');
const Setting = require('../../models/Setting');

const HOME_KEYS = ['home.hero', 'home.about', 'home.cta'];

const toSettingMap = (settings) =>
  settings.reduce((acc, item) => {
    acc[item.key] = item.value;
    return acc;
  }, {});

const getHomeSettings = asyncHandler(async (_req, res) => {
  const settings = await Setting.findByKeys(HOME_KEYS);
  res.json({ success: true, data: toSettingMap(settings) });
});

const updateHomeSettings = asyncHandler(async (req, res) => {
  const entries = Object.entries(req.body || {});

  await Promise.all(entries.map(([key, value]) => Setting.upsert(key, value)));

  const settings = await Setting.findByKeys(HOME_KEYS);
  res.json({
    success: true,
    data: toSettingMap(settings),
    message: 'Homepage settings updated'
  });
});

module.exports = {
  getHomeSettings,
  updateHomeSettings
};

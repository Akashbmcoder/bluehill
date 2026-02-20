const asyncHandler = require('../../utils/asyncHandler');
const ApiError = require('../../utils/apiError');

const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'Image file is required');
  }

  const url = `/uploads/${req.file.filename}`;
  res.status(201).json({ success: true, data: { url } });
});

module.exports = {
  uploadImage
};

const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');
const { verifyToken } = require('../utils/jwt');
const User = require('../models/User');

const auth = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization || '';

  if (!header.startsWith('Bearer ')) {
    throw new ApiError(401, 'Authorization token missing');
  }

  const token = header.split(' ')[1];
  const decoded = verifyToken(token);
  const user = await User.findById(decoded.id);

  if (!user) {
    throw new ApiError(401, 'User not found');
  }

  req.user = {
    id: user._id,
    role: user.role,
    name: user.name,
    email: user.email
  };

  next();
});

module.exports = auth;

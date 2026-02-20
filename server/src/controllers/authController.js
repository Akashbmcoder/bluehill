const User = require('../models/User');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');
const { signToken } = require('../utils/jwt');
const { ROLES } = require('../constants/roles');

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required');
  }

  const user = await User.findByEmail(email, { includePassword: true });

  if (!user || !(await User.comparePassword(password, user.password))) {
    throw new ApiError(401, 'Invalid email or password');
  }

  if (![ROLES.ADMIN, ROLES.EDITOR].includes(user.role)) {
    throw new ApiError(403, 'User role is not allowed in admin panel');
  }

  const token = signToken({ id: user._id, role: user.role });

  res.json({
    success: true,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json({ success: true, user });
});

module.exports = {
  login,
  me
};

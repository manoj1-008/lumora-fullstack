const User = require('../models/User');
const AppError = require('../utils/AppError');
const { signToken } = require('../utils/jwt');

async function register(req, res, next) {
  try {
    const { name, email, password, learningGoal } = req.body;
    const existing = await User.findOne({ email });
    if (existing) {
      return next(new AppError('An account with this email already exists.', 409));
    }

    const user = await User.create({
      name,
      email,
      password,
      role: 'user',
      learningGoal: learningGoal || undefined,
      lastLoginAt: new Date()
    });

    const token = signToken(user);

    return res.status(201).json({
      success: true,
      message: 'Account created successfully.',
      data: {
        token,
        user: user.toJSON()
      }
    });
  } catch (err) {
    return next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return next(new AppError('Invalid email or password.', 401));
    }

    if (!user.isActive) {
      return next(new AppError('Your account has been deactivated. Contact an administrator.', 403));
    }

    user.lastLoginAt = new Date();
    await user.save({ validateBeforeSave: false });

    const token = signToken(user);

    return res.status(200).json({
      success: true,
      message: 'Signed in successfully.',
      data: {
        token,
        user: user.toJSON()
      }
    });
  } catch (err) {
    return next(err);
  }
}

async function getMe(req, res) {
  return res.status(200).json({
    success: true,
    data: {
      user: req.user.toJSON()
    }
  });
}

async function updateProfile(req, res, next) {
  try {
    const allowedFields = ['name', 'bio', 'learningGoal', 'skills'];
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        req.user[field] = req.body[field];
      }
    }
    await req.user.save();

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      data: {
        user: req.user.toJSON()
      }
    });
  } catch (err) {
    return next(err);
  }
}

async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');
    if (!user || !(await user.comparePassword(currentPassword))) {
      return next(new AppError('Current password is incorrect.', 400));
    }

    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Password updated successfully.'
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { register, login, getMe, updateProfile, changePassword };

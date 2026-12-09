const User = require('../models/User');
const Course = require('../models/Course');
const AppError = require('../utils/AppError');

async function getAdminOverview(_req, res, next) {
  try {
    const [totalUsers, activeUsers, totalCourses, completedCourses, usersByRole] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ isActive: true }),
      Course.countDocuments(),
      Course.countDocuments({ status: 'completed' }),
      User.aggregate([{ $group: { _id: '$role', count: { $sum: 1 } } }])
    ]);

    const roleBreakdown = usersByRole.reduce((acc, row) => {
      acc[row._id] = row.count;
      return acc;
    }, {});

    return res.status(200).json({
      success: true,
      data: {
        overview: {
          totalUsers,
          activeUsers,
          totalCourses,
          completedCourses,
          roleBreakdown
        }
      }
    });
  } catch (err) {
    return next(err);
  }
}

async function listUsers(req, res, next) {
  try {
    const { search = '', role } = req.query;
    const filter = {};
    if (role && role !== 'All') {
      filter.role = role;
    }
    if (search && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ name: regex }, { email: regex }];
    }

    const users = await User.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      data: { users }
    });
  } catch (err) {
    return next(err);
  }
}

async function updateUserAccess(req, res, next) {
  try {
    const targetUser = await User.findById(req.params.id);
    if (!targetUser) {
      return next(new AppError('User not found.', 404));
    }

    if (targetUser._id.toString() === req.user._id.toString() && req.body.isActive === false) {
      return next(new AppError('Administrators cannot deactivate their own account.', 400));
    }

    if (req.body.role !== undefined) targetUser.role = req.body.role;
    if (req.body.isActive !== undefined) targetUser.isActive = req.body.isActive;
    await targetUser.save();

    return res.status(200).json({
      success: true,
      message: 'User access updated successfully.',
      data: { user: targetUser.toJSON() }
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { getAdminOverview, listUsers, updateUserAccess };

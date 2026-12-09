const Course = require('../models/Course');
const AppError = require('../utils/AppError');

async function listCourses(req, res, next) {
  try {
    const {
      search = '',
      category,
      difficulty,
      status,
      mine,
      sort = '-createdAt',
      page = 1,
      limit = 12
    } = req.query;

    const filter = {};

    if (mine === 'true' || req.user.role === 'user') {
      if (mine === 'true') {
        filter.createdBy = req.user._id;
      }
    }

    if (category && category !== 'All') {
      filter.category = category;
    }
    if (difficulty && difficulty !== 'All') {
      filter.difficulty = difficulty;
    }
    if (status && status !== 'All') {
      filter.status = status;
    }
    if (search && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ title: regex }, { description: regex }, { tags: regex }];
    }

    const allowedSorts = {
      '-createdAt': { createdAt: -1 },
      createdAt: { createdAt: 1 },
      '-progress': { progress: -1 },
      progress: { progress: 1 },
      title: { title: 1 }
    };
    const sortSpec = allowedSorts[sort] || { createdAt: -1 };

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 12));
    const skip = (pageNum - 1) * limitNum;

    const [courses, total] = await Promise.all([
      Course.find(filter)
        .populate('createdBy', 'name email role')
        .sort(sortSpec)
        .skip(skip)
        .limit(limitNum),
      Course.countDocuments(filter)
    ]);

    return res.status(200).json({
      success: true,
      data: {
        courses,
        pagination: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(total / limitNum) || 1
        }
      }
    });
  } catch (err) {
    return next(err);
  }
}

async function getCourseById(req, res, next) {
  try {
    const course = await Course.findById(req.params.id).populate('createdBy', 'name email role');
    if (!course) {
      return next(new AppError('Learning module not found.', 404));
    }
    return res.status(200).json({
      success: true,
      data: { course }
    });
  } catch (err) {
    return next(err);
  }
}

async function createCourse(req, res, next) {
  try {
    const payload = {
      ...req.body,
      createdBy: req.user._id
    };
    if (payload.progress === 100) {
      payload.status = 'completed';
    } else if (payload.progress > 0 && payload.status === 'planned') {
      payload.status = 'in_progress';
    }

    const course = await Course.create(payload);
    await course.populate('createdBy', 'name email role');

    return res.status(201).json({
      success: true,
      message: 'Learning module created successfully.',
      data: { course }
    });
  } catch (err) {
    return next(err);
  }
}

async function updateCourse(req, res, next) {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return next(new AppError('Learning module not found.', 404));
    }

    const isOwner = course.createdBy.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return next(new AppError('You do not have permission to edit this module.', 403));
    }

    Object.assign(course, req.body);
    if (course.progress === 100) {
      course.status = 'completed';
    }
    await course.save();
    await course.populate('createdBy', 'name email role');

    return res.status(200).json({
      success: true,
      message: 'Learning module updated successfully.',
      data: { course }
    });
  } catch (err) {
    return next(err);
  }
}

async function deleteCourse(req, res, next) {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return next(new AppError('Learning module not found.', 404));
    }

    const isOwner = course.createdBy.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return next(new AppError('You do not have permission to delete this module.', 403));
    }

    await course.deleteOne();
    return res.status(200).json({
      success: true,
      message: 'Learning module deleted successfully.'
    });
  } catch (err) {
    return next(err);
  }
}

async function getDashboardStats(req, res, next) {
  try {
    const courses = await Course.find({ createdBy: req.user._id });
    const totalCourses = courses.length;
    const completed = courses.filter((c) => c.status === 'completed').length;
    const inProgress = courses.filter((c) => c.status === 'in_progress').length;
    const totalHours = courses.reduce((sum, c) => sum + (c.estimatedHours || 0), 0);
    const avgProgress =
      totalCourses > 0
        ? Math.round(courses.reduce((sum, c) => sum + (c.progress || 0), 0) / totalCourses)
        : 0;

    return res.status(200).json({
      success: true,
      data: {
        stats: {
          totalCourses,
          completed,
          inProgress,
          totalHours,
          avgProgress
        }
      }
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  listCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getDashboardStats
};

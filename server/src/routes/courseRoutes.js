const express = require('express');
const {
  listCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getDashboardStats
} = require('../controllers/courseController');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { createCourseSchema, updateCourseSchema } = require('../validators/schemas');

const router = express.Router();

router.use(authenticate);

router.get('/stats', getDashboardStats);
router.get('/', listCourses);
router.post('/', validate(createCourseSchema), createCourse);
router.get('/:id', getCourseById);
router.patch('/:id', validate(updateCourseSchema), updateCourse);
router.delete('/:id', deleteCourse);

module.exports = router;

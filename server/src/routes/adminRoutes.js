const express = require('express');
const {
  getAdminOverview,
  listUsers,
  updateUserAccess
} = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { adminUpdateUserSchema } = require('../validators/schemas');

const router = express.Router();

router.use(authenticate, authorize('admin'));

router.get('/overview', getAdminOverview);
router.get('/users', listUsers);
router.patch('/users/:id', validate(adminUpdateUserSchema), updateUserAccess);

module.exports = router;

const express = require('express');
const controller = require('../controllers/qualificationController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();
router.route('/').get(controller.getAll).post(protect, requireAdmin, controller.create).delete(protect, requireAdmin, controller.removeAll);
router.route('/:id').get(controller.getById).put(protect, requireAdmin, controller.update).delete(protect, requireAdmin, controller.remove);
module.exports = router;

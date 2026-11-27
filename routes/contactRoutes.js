const express = require('express');
const controller = require('../controllers/contactController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();
router.route('/').get(protect, requireAdmin, controller.getAll).post(controller.create).delete(protect, requireAdmin, controller.removeAll);
router.route('/:id').get(protect, requireAdmin, controller.getById).put(protect, requireAdmin, controller.update).delete(protect, requireAdmin, controller.remove);
module.exports = router;

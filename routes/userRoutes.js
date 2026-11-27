const express = require('express');
const controller = require('../controllers/userController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();
router.post('/signin', controller.signIn);
router.post('/signup', controller.signUp);
router.post('/signout', protect, controller.signOut);
router.get('/signout', protect, controller.signOut);
router.route('/').get(protect, requireAdmin, controller.getAll).post(protect, requireAdmin, controller.create).delete(protect, requireAdmin, controller.removeAll);
router.route('/:id').get(protect, requireAdmin, controller.getById).put(protect, requireAdmin, controller.update).delete(protect, requireAdmin, controller.remove);
module.exports = router;

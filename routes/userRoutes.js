const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authorize } = require('../middleware/authMiddleware');

// Analysts and Admins can view users
router.get('/', authorize('admin', 'analyst'), userController.getUsers);

// Only Admins can create new users
router.post('/', authorize('admin'), userController.createUser);

module.exports = router;

const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { authorize } = require('../middleware/authMiddleware');

// Viewers are intentionally left out as per requirements
router.get('/summary', authorize('analyst', 'admin'), dashboardController.getSummary);

module.exports = router;

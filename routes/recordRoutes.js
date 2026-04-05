const express = require('express');
const router = express.Router();
const recordController = require('../controllers/recordController');
const { authorize } = require('../middleware/authMiddleware');

// Viewers, Analysts, and Admins can view records
router.get('/', authorize('viewer', 'analyst', 'admin'), recordController.getRecords);

// Only Admins can modify records
router.post('/', authorize('admin'), recordController.createRecord);
router.put('/:id', authorize('admin'), recordController.updateRecord);
router.delete('/:id', authorize('admin'), recordController.deleteRecord);

module.exports = router;

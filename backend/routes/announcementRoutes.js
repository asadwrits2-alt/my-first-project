const express = require('express');
const { createAnnouncement, getAnnouncements } = require('../controllers/announcementController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, roleMiddleware('admin', 'teacher'), createAnnouncement);
router.get('/', authMiddleware, getAnnouncements);

module.exports = router;

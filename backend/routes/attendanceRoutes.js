const express = require('express');
const { markAttendance, getAttendance, getStudentAttendance } = require('../controllers/attendanceController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, roleMiddleware('teacher', 'admin'), markAttendance);
router.get('/', authMiddleware, getAttendance);
router.get('/student/:studentId', authMiddleware, getStudentAttendance);

module.exports = router;

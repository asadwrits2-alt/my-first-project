const express = require('express');
const { addGrade, getStudentGrades, getGradesBySubject } = require('../controllers/gradeController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, roleMiddleware('teacher', 'admin'), addGrade);
router.get('/student/:studentId', authMiddleware, getStudentGrades);
router.get('/', authMiddleware, getGradesBySubject);

module.exports = router;

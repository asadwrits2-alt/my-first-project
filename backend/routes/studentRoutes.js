const express = require('express');
const { createStudent, getStudents, getStudentById, updateStudent } = require('../controllers/studentController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, roleMiddleware('admin', 'teacher'), createStudent);
router.get('/', authMiddleware, getStudents);
router.get('/:id', authMiddleware, getStudentById);
router.put('/:id', authMiddleware, roleMiddleware('admin', 'teacher'), updateStudent);

module.exports = router;

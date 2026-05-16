const express = require('express');
const { addFee, recordPayment, getStudentFees, getAllFees } = require('../controllers/feeController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, roleMiddleware('admin'), addFee);
router.post('/payment', authMiddleware, roleMiddleware('admin'), recordPayment);
router.get('/student/:studentId', authMiddleware, getStudentFees);
router.get('/', authMiddleware, roleMiddleware('admin'), getAllFees);

module.exports = router;

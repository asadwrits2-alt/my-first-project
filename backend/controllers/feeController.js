const Fee = require('../models/Fee');
const Student = require('../models/Student');
const { sendResponse, handleError } = require('../utils/helpers');
const { sendWhatsAppMessage } = require('../utils/whatsapp');

const addFee = async (req, res) => {
  try {
    const { studentId, amount, feeType, dueDate } = req.body;

    const fee = new Fee({
      studentId,
      amount,
      feeType,
      dueDate,
      status: 'pending',
    });

    await fee.save();
    sendResponse(res, 201, 'Fee added successfully', fee);
  } catch (error) {
    handleError(res, error);
  }
};

const recordPayment = async (req, res) => {
  try {
    const { feeId, paymentMethod } = req.body;

    const fee = await Fee.findByIdAndUpdate(
      feeId,
      {
        status: 'paid',
        paidDate: new Date(),
        paymentMethod,
      },
      { new: true }
    ).populate('studentId');

    if (!fee) {
      return sendResponse(res, 404, 'Fee not found');
    }

    const student = await Student.findById(fee.studentId).populate('parentId');
    if (student?.parentId?.phone) {
      const message = `Fee payment received for ${student.userId.name}. Amount: ${fee.amount}. Thank you!`;
      await sendWhatsAppMessage(student.parentId.phone, message).catch(err => console.log('WhatsApp send failed:', err));
    }

    sendResponse(res, 200, 'Payment recorded', fee);
  } catch (error) {
    handleError(res, error);
  }
};

const getStudentFees = async (req, res) => {
  try {
    const { studentId } = req.params;
    const fees = await Fee.find({ studentId }).sort({ dueDate: -1 });

    const summary = {
      total: fees.reduce((sum, f) => sum + f.amount, 0),
      paid: fees.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0),
      pending: fees.filter(f => f.status === 'pending').reduce((sum, f) => sum + f.amount, 0),
      overdue: fees.filter(f => f.status === 'overdue').reduce((sum, f) => sum + f.amount, 0),
    };

    sendResponse(res, 200, 'Fees retrieved', { fees, summary });
  } catch (error) {
    handleError(res, error);
  }
};

const getAllFees = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const fees = await Fee.find(filter)
      .populate('studentId', 'rollNumber')
      .sort({ dueDate: -1 });

    sendResponse(res, 200, 'All fees retrieved', fees);
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = { addFee, recordPayment, getStudentFees, getAllFees };

const Attendance = require('../models/Attendance');
const { sendResponse, handleError } = require('../utils/helpers');

const markAttendance = async (req, res) => {
  try {
    const { studentId, date, status, remarks } = req.body;

    let attendance = await Attendance.findOne({ studentId, date: new Date(date) });

    if (attendance) {
      attendance.status = status;
      attendance.remarks = remarks;
      attendance.markedBy = req.user.id;
    } else {
      attendance = new Attendance({
        studentId,
        date: new Date(date),
        status,
        remarks,
        markedBy: req.user.id,
      });
    }

    await attendance.save();
    sendResponse(res, 201, 'Attendance marked', attendance);
  } catch (error) {
    handleError(res, error);
  }
};

const getAttendance = async (req, res) => {
  try {
    const { studentId, startDate, endDate } = req.query;
    const filter = {};

    if (studentId) filter.studentId = studentId;
    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const attendance = await Attendance.find(filter)
      .populate('studentId', 'rollNumber')
      .populate('markedBy', 'name');

    sendResponse(res, 200, 'Attendance retrieved', attendance);
  } catch (error) {
    handleError(res, error);
  }
};

const getStudentAttendance = async (req, res) => {
  try {
    const { studentId } = req.params;
    const attendance = await Attendance.find({ studentId })
      .sort({ date: -1 })
      .populate('markedBy', 'name');

    const stats = {
      total: attendance.length,
      present: attendance.filter(a => a.status === 'present').length,
      absent: attendance.filter(a => a.status === 'absent').length,
      leave: attendance.filter(a => a.status === 'leave').length,
    };

    sendResponse(res, 200, 'Student attendance retrieved', { attendance, stats });
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = { markAttendance, getAttendance, getStudentAttendance };

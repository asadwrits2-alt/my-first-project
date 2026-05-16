const Grade = require('../models/Grade');
const { sendResponse, handleError } = require('../utils/helpers');

const addGrade = async (req, res) => {
  try {
    const { studentId, subject, examType, marks, grade, remarks } = req.body;

    const gradeRecord = new Grade({
      studentId,
      subject,
      examType,
      marks,
      grade,
      remarks,
      teacherId: req.user.id,
    });

    await gradeRecord.save();
    sendResponse(res, 201, 'Grade added successfully', gradeRecord);
  } catch (error) {
    handleError(res, error);
  }
};

const getStudentGrades = async (req, res) => {
  try {
    const { studentId } = req.params;
    const grades = await Grade.find({ studentId })
      .populate('teacherId', 'name')
      .sort({ date: -1 });

    sendResponse(res, 200, 'Grades retrieved', grades);
  } catch (error) {
    handleError(res, error);
  }
};

const getGradesBySubject = async (req, res) => {
  try {
    const { subject, examType } = req.query;
    const filter = {};

    if (subject) filter.subject = subject;
    if (examType) filter.examType = examType;

    const grades = await Grade.find(filter)
      .populate('studentId', 'rollNumber')
      .populate('teacherId', 'name');

    sendResponse(res, 200, 'Grades retrieved', grades);
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = { addGrade, getStudentGrades, getGradesBySubject };

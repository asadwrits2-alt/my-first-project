const Student = require('../models/Student');
const User = require('../models/User');
const { sendResponse, handleError } = require('../utils/helpers');

const createStudent = async (req, res) => {
  try {
    const { userId, rollNumber, class: className, section, parentId, dateOfBirth, address, guardianName, guardianPhone } = req.body;

    const existingStudent = await Student.findOne({ rollNumber });
    if (existingStudent) {
      return sendResponse(res, 400, 'Roll number already exists');
    }

    const student = new Student({
      userId,
      rollNumber,
      class: className,
      section,
      parentId,
      dateOfBirth,
      address,
      guardianName,
      guardianPhone,
    });

    await student.save();
    sendResponse(res, 201, 'Student created successfully', student);
  } catch (error) {
    handleError(res, error);
  }
};

const getStudents = async (req, res) => {
  try {
    const { class: className, section } = req.query;
    const filter = {};
    if (className) filter.class = className;
    if (section) filter.section = section;

    const students = await Student.find(filter)
      .populate('userId', 'name email phone')
      .populate('parentId', 'name email phone');

    sendResponse(res, 200, 'Students retrieved', students);
  } catch (error) {
    handleError(res, error);
  }
};

const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate('userId', 'name email phone')
      .populate('parentId', 'name email phone');

    if (!student) {
      return sendResponse(res, 404, 'Student not found');
    }

    sendResponse(res, 200, 'Student retrieved', student);
  } catch (error) {
    handleError(res, error);
  }
};

const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('userId', 'name email phone')
      .populate('parentId', 'name email phone');

    if (!student) {
      return sendResponse(res, 404, 'Student not found');
    }

    sendResponse(res, 200, 'Student updated', student);
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = { createStudent, getStudents, getStudentById, updateStudent };

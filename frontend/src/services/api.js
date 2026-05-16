import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

export const studentAPI = {
  getStudents: (params) => api.get('/students', { params }),
  getStudentById: (id) => api.get(`/students/${id}`),
  createStudent: (data) => api.post('/students', data),
  updateStudent: (id, data) => api.put(`/students/${id}`, data),
};

export const gradeAPI = {
  addGrade: (data) => api.post('/grades', data),
  getStudentGrades: (studentId) => api.get(`/grades/student/${studentId}`),
  getGradesBySubject: (params) => api.get('/grades', { params }),
};

export const attendanceAPI = {
  markAttendance: (data) => api.post('/attendance', data),
  getAttendance: (params) => api.get('/attendance', { params }),
  getStudentAttendance: (studentId) => api.get(`/attendance/student/${studentId}`),
};

export const feeAPI = {
  addFee: (data) => api.post('/fees', data),
  recordPayment: (data) => api.post('/fees/payment', data),
  getStudentFees: (studentId) => api.get(`/fees/student/${studentId}`),
  getAllFees: (params) => api.get('/fees', { params }),
};

export const messageAPI = {
  sendMessage: (data) => api.post('/messages', data),
  getMessages: (params) => api.get('/messages', { params }),
  markAsRead: (messageId) => api.put(`/messages/${messageId}/read`),
};

export const announcementAPI = {
  createAnnouncement: (data) => api.post('/announcements', data),
  getAnnouncements: (params) => api.get('/announcements', { params }),
};

export default api;

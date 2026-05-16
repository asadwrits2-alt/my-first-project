import React, { useState, useEffect } from 'react';
import { studentAPI, attendanceAPI } from '../services/api';
import './TeacherDashboard.css';

const TeacherDashboard = ({ user }) => {
  const [students, setStudents] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, [selectedClass]);

  const fetchStudents = async () => {
    if (!selectedClass) return;
    try {
      setLoading(true);
      const response = await studentAPI.getStudents({ class: selectedClass });
      setStudents(response.data.data);
      const initialAttendance = {};
      response.data.data.forEach(student => {
        initialAttendance[student._id] = 'present';
      });
      setAttendance(initialAttendance);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAttendanceChange = (studentId, status) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const submitAttendance = async () => {
    try {
      for (const [studentId, status] of Object.entries(attendance)) {
        await attendanceAPI.markAttendance({
          studentId,
          date: attendanceDate,
          status
        });
      }
      alert('Attendance marked successfully');
    } catch (error) {
      console.error('Error marking attendance:', error);
      alert('Failed to mark attendance');
    }
  };

  return (
    <div className="teacher-dashboard">
      <h1>Teacher Dashboard</h1>

      <div className="attendance-section">
        <h2>Mark Attendance</h2>

        <div className="controls">
          <div className="control-group">
            <label>Select Class</label>
            <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
              <option value="">Choose a class</option>
              <option value="1A">Class 1A</option>
              <option value="1B">Class 1B</option>
              <option value="2A">Class 2A</option>
              <option value="2B">Class 2B</option>
            </select>
          </div>

          <div className="control-group">
            <label>Date</label>
            <input
              type="date"
              value={attendanceDate}
              onChange={(e) => setAttendanceDate(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <p>Loading students...</p>
        ) : students.length > 0 ? (
          <>
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>Roll Number</th>
                  <th>Student Name</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student._id}>
                    <td>{student.rollNumber}</td>
                    <td>{student.userId?.name}</td>
                    <td>
                      <select
                        value={attendance[student._id] || 'present'}
                        onChange={(e) => handleAttendanceChange(student._id, e.target.value)}
                      >
                        <option value="present">Present</option>
                        <option value="absent">Absent</option>
                        <option value="leave">Leave</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="submit-btn" onClick={submitAttendance}>
              Submit Attendance
            </button>
          </>
        ) : (
          <p>Select a class to view students</p>
        )}
      </div>
    </div>
  );
};

export default TeacherDashboard;

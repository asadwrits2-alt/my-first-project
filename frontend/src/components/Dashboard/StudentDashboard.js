import React, { useState, useEffect } from 'react';
import { studentAPI, gradeAPI, attendanceAPI, feeAPI } from '../services/api';
import './Dashboard.css';

const StudentDashboard = ({ user }) => {
  const [student, setStudent] = useState(null);
  const [grades, setGrades] = useState([]);
  const [attendance, setAttendance] = useState(null);
  const [fees, setFees] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudentData();
  }, []);

  const fetchStudentData = async () => {
    try {
      setLoading(true);
      const [gradesRes, attendanceRes, feesRes] = await Promise.all([
        gradeAPI.getStudentGrades(user.id),
        attendanceAPI.getStudentAttendance(user.id),
        feeAPI.getStudentFees(user.id),
      ]);

      setGrades(gradesRes.data.data);
      setAttendance(attendanceRes.data.data.stats);
      setFees(feesRes.data.data.summary);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard">
      <h1>Student Dashboard</h1>

      <div className="dashboard-grid">
        <div className="card">
          <h3>Attendance</h3>
          {attendance && (
            <div className="stats">
              <div className="stat-item">
                <span>Present:</span>
                <strong>{attendance.present}</strong>
              </div>
              <div className="stat-item">
                <span>Absent:</span>
                <strong>{attendance.absent}</strong>
              </div>
              <div className="stat-item">
                <span>Leave:</span>
                <strong>{attendance.leave}</strong>
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <h3>Fee Status</h3>
          {fees && (
            <div className="stats">
              <div className="stat-item">
                <span>Total:</span>
                <strong>${fees.total}</strong>
              </div>
              <div className="stat-item">
                <span>Paid:</span>
                <strong className="paid">${fees.paid}</strong>
              </div>
              <div className="stat-item">
                <span>Pending:</span>
                <strong className="pending">${fees.pending}</strong>
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <h3>Recent Grades</h3>
          {grades.length > 0 ? (
            <div className="grades-list">
              {grades.slice(0, 5).map((grade) => (
                <div key={grade._id} className="grade-item">
                  <span>{grade.subject}</span>
                  <strong>{grade.marks}/100</strong>
                </div>
              ))}
            </div>
          ) : (
            <p>No grades yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;

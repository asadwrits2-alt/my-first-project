import React, { useState, useEffect } from 'react';
import { feeAPI, studentAPI } from '../services/api';
import './AdminDashboard.css';

const AdminDashboard = ({ user }) => {
  const [fees, setFees] = useState([]);
  const [students, setStudents] = useState([]);
  const [activeTab, setActiveTab] = useState('fees');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (activeTab === 'fees') {
      fetchFees();
    } else if (activeTab === 'students') {
      fetchStudents();
    }
  }, [activeTab]);

  const fetchFees = async () => {
    try {
      setLoading(true);
      const response = await feeAPI.getAllFees();
      setFees(response.data.data);
    } catch (error) {
      console.error('Error fetching fees:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await studentAPI.getStudents();
      setStudents(response.data.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'fees' ? 'active' : ''}`}
          onClick={() => setActiveTab('fees')}
        >
          Fee Management
        </button>
        <button
          className={`tab ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => setActiveTab('students')}
        >
          Students
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'fees' && (
          <div className="fees-section">
            <h2>Fee Records</h2>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Amount</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Due Date</th>
                  </tr>
                </thead>
                <tbody>
                  {fees.map(fee => (
                    <tr key={fee._id}>
                      <td>{fee.studentId?.rollNumber}</td>
                      <td>${fee.amount}</td>
                      <td>{fee.feeType}</td>
                      <td>
                        <span className={`status ${fee.status}`}>
                          {fee.status}
                        </span>
                      </td>
                      <td>{new Date(fee.dueDate).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'students' && (
          <div className="students-section">
            <h2>All Students</h2>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Roll Number</th>
                    <th>Name</th>
                    <th>Class</th>
                    <th>Section</th>
                    <th>Email</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(student => (
                    <tr key={student._id}>
                      <td>{student.rollNumber}</td>
                      <td>{student.userId?.name}</td>
                      <td>{student.class}</td>
                      <td>{student.section}</td>
                      <td>{student.userId?.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

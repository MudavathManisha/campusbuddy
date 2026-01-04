// src/pages/StudentDashboard.jsx
import React from "react";
import "../css/student_dashboard.css"; // make sure path is correct
import { NavLink } from "react-router-dom";

export default function StudentDashboard() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark fixed-top dashboard-navbar">
        <div className="container-fluid">
          <span className="navbar-brand fw-bold"> 🧠 CampusBuddy </span>
          <div className="ms-auto text-white">
            <i className="bi bi-bell me-3"></i>
            <span className="fw-semibold">Student</span>
          </div>
        </div>
      </nav>

      {/* SIDEBAR */}
      <div className="sidebar">
        <NavLink
          to="/student-dashboard"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/student-attendance"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Attendance
        </NavLink>

        <NavLink
          to="/student-marks"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Marks
        </NavLink>

        <NavLink
          to="/student-leave"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Leave
        </NavLink>

        <NavLink
          to="/student-exam-seating"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Exam Seating
        </NavLink>
        <a href="/login" className="text-danger">
          <i className="bi bi-box-arrow-right me-2"></i>Logout
        </a>

        {/* STUDENT PROFILE */}
        <div className="sidebar-profile">
          <div className="profile-avatar">👤</div>
          <div className="profile-info">
            <div className="profile-name">Student Name</div>
            <div className="profile-roll">CS01A001</div>
            <div className="profile-dept">CSE</div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="content">
        <h2 className="mb-4">Welcome Back 👋</h2>

        {/* STATS CARDS */}
        <div className="row g-4">
          <div className="col-md-3">
            <div className="card stat-card">
              <h6>Attendance</h6>
              <h3>86%</h3>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card stat-card">
              <h6>Leaves Used</h6>
              <h3>3</h3>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card stat-card">
              <h6>Internal Avg</h6>
              <h3>78%</h3>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card stat-card">
              <h6>Notifications</h6>
              <h3>2</h3>
            </div>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="row mt-5 g-4">
          <div className="col-md-6">
            <div className="card action-card">
              <h5>📄 Apply for Leave</h5>
              <p>Upload your leave letter and track approval status.</p>
              <button className="btn btn-primary">Upload Leave</button>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card action-card">
              <h5>🪑 Exam Seating</h5>
              <p>Check your exam hall and seat number.</p>
              <button className="btn btn-outline-primary">View Seating</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

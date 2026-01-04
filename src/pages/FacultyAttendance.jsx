import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export default function FacultyAttendance() {
  const [preview, setPreview] = useState(null);
  const [showResult, setShowResult] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar px-4">
        <span className="navbar-brand">CampusBuddy | Faculty</span>
        <div className="ms-auto d-flex align-items-center gap-4 text-white">
          <i className="bi bi-bell"></i>
          <i className="bi bi-person-circle"></i>
        </div>
      </nav>

      {/* SIDEBAR */}
      <div className="sidebar">
        <NavLink
          to="/faculty-dashboard"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <i className="bi bi-speedometer2 me-2"></i> Dashboard
        </NavLink>

        <NavLink
          to="/faculty-attendance"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <i className="bi bi-calendar-check me-2"></i> Attendance
        </NavLink>

        <NavLink
          to="/faculty-marks"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <i className="bi bi-bar-chart-fill me-2"></i> Marks
        </NavLink>

        <NavLink
          to="/faculty-seating"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <i className="bi bi-grid-3x3-gap me-2"></i> Exam Seating
        </NavLink>

        <NavLink
          to="/login"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          <i className="bi bi-box-arrow-right me-2"></i> Logout
        </NavLink>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        <h3 className="mb-4">📸 AI-Based Attendance</h3>

        {/* Upload Card */}
        <div className="card p-4 mb-4">
          <div className="row g-3 mb-3">
            <div className="col-md-3">
              <label className="form-label">Class</label>
              <input className="form-control" placeholder="CSE – II Year" />
            </div>

            <div className="col-md-3">
              <label className="form-label">Subject</label>
              <input className="form-control" placeholder="Data Science" />
            </div>

            <div className="col-md-3">
              <label className="form-label">Date</label>
              <input type="date" className="form-control" />
            </div>

            <div className="col-md-3">
              <label className="form-label">Period</label>
              <select className="form-select">
                <option>Period 1</option>
                <option>Period 2</option>
                <option>Period 3</option>
              </select>
            </div>
          </div>

          {/* Upload */}
          <div
            className="upload-box"
            onClick={() => document.getElementById("fileInput").click()}
          >
            <i className="bi bi-cloud-arrow-up"></i>
            <p className="fw-semibold mt-2 mb-1">
              Click or Drag Attendance Sheet
            </p>
            <small className="text-muted">
              PNG / JPG (AI will auto-detect roll numbers)
            </small>

            <input
              type="file"
              id="fileInput"
              hidden
              accept="image/*"
              onChange={(e) =>
                setPreview(URL.createObjectURL(e.target.files[0]))
              }
            />
          </div>

          {/* Preview */}
          {preview && (
            <div className="text-center mt-3">
              <p className="fw-semibold mb-2">📷 Preview</p>
              <img src={preview} className="preview-img" alt="preview" />
            </div>
          )}

          <button
            className="btn btn-primary mt-4 w-100"
            onClick={() => setShowResult(true)}
          >
            Analyze Attendance
          </button>
        </div>

        {/* AI RESULT */}
        {showResult && (
          <div className="card p-4">
            <h5 className="mb-3">🧠 AI Extracted Attendance</h5>

            <div className="table-responsive">
              <table className="table table-bordered text-center">
                <thead>
                  <tr>
                    <th>Roll No</th>
                    <th>Student Name</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>23241A67D1</td>
                    <td>Abdullah Mohammed</td>
                    <td className="text-success fw-bold">Present</td>
                  </tr>
                  <tr>
                    <td>23241A67D2</td>
                    <td>Akhilesh Teja Goli</td>
                    <td className="text-danger fw-bold">Absent</td>
                  </tr>
                  <tr>
                    <td>23241A67D3</td>
                    <td>B Akshitha</td>
                    <td className="text-success fw-bold">Present</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <button className="btn btn-success w-100 mt-3">
              Confirm & Submit Attendance
            </button>
          </div>
        )}
      </div>

      {/* STYLES */}
      <style>{`
        body {
          background: #f4f6fb;
          font-family: "Segoe UI", sans-serif;
        }

        .navbar {
          background: linear-gradient(90deg, #4b6cb7, #182848);
          position: fixed;
          top: 0;
          width: 100%;
          height: 60px;
          z-index: 1000;
        }

        .navbar-brand {
          color: white;
          font-weight: bold;
        }

        .sidebar {
          position: fixed;
          top: 60px;
          width: 230px;
          height: calc(100vh - 60px);
          background: #182848;
          padding-top: 20px;
        }

        .sidebar a {
          display: block;
          color: #ddd;
          padding: 12px 20px;
          text-decoration: none;
        }

        .sidebar a.active,
        .sidebar a:hover {
          background: #4b6cb7;
          color: white;
          border-radius: 6px;
          margin: 0 10px;
        }

        .main-content {
          margin-left: 230px;
          margin-top: 60px;
          padding: 30px;
        }

        .card {
          border-radius: 14px;
          border: none;
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
        }

        .upload-box {
          border: 2px dashed #4b6cb7;
          border-radius: 12px;
          padding: 20px;
          text-align: center;
          cursor: pointer;
          background: #f8f9ff;
        }

        .upload-box i {
          font-size: 30px;
          color: #4b6cb7;
        }

        .preview-img {
          max-height: 200px;
          border-radius: 10px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }
      `}</style>
    </>
  );
}

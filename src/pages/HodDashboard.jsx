// src/pages/HodDashboard.jsx
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const HodDashboard = () => {
  // Sample data
  const [leaves, setLeaves] = useState([
    { id: 1, student_id: "CS01A001", from_date: "01-02-2026", to_date: "03-02-2026", reason: "Medical" },
    { id: 2, student_id: "CS01A002", from_date: "05-02-2026", to_date: "06-02-2026", reason: "Personal" },
  ]);

  const approveLeave = (id) => setLeaves(leaves.filter(l => l.id !== id));
  const rejectLeave = (id) => setLeaves(leaves.filter(l => l.id !== id));

  // Sidebar links
  const sidebarLinks = [
    { name: "Dashboard", icon: "bi-speedometer2", href: "/hod-dashboard" },
    { name: "Leave Approvals", icon: "bi-envelope-check", href: "/hod-leave" },
    { name: "Attendance", icon: "bi-calendar-check", href: "/hod-attendance" },
    { name: "Marks", icon: "bi-bar-chart-fill", href: "/hod-marks" },
    { name: "Exam Seating", icon: "bi-grid-3x3-gap", href: "/hod-seating" },
    { name: "Logout", icon: "bi-box-arrow-right", href: "/login" },
  ];

  return (
    <div style={{ fontFamily: '"Segoe UI", sans-serif', background: "#f4f6fb" }}>
      {/* NAVBAR */}
      <nav
        className="navbar px-4 d-flex align-items-center"
        style={{
          background: "linear-gradient(90deg, #4b6cb7, #182848)",
          position: "fixed",
          top: 0,
          width: "100%",
          height: "60px",
          zIndex: 1000,
        }}
      >
        <span className="navbar-brand text-white fw-bold">CampusBuddy | HOD</span>
      </nav>

      {/* SIDEBAR */}
      <div
        className="sidebar d-flex flex-column"
        style={{
          position: "fixed",
          top: "60px",
          width: "230px",
          height: "calc(100vh - 60px)",
          background: "#182848",
          paddingTop: "20px",
        }}
      >
        {sidebarLinks.map((link, idx) => (
          <a
            key={idx}
            href={link.href}
            className="text-decoration-none px-3 py-2"
            style={{
              color: "#ddd",
              display: "block",
              margin: "0 10px",
              borderRadius: "6px",
              transition: "0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#4b6cb7")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            <i className={`bi ${link.icon} me-2`}></i>
            {link.name}
          </a>
        ))}

        {/* PROFILE */}
        <div
          className="mt-auto text-center text-white"
          style={{ padding: "18px", borderTop: "1px solid rgba(255,255,255,0.15)" }}
        >
          <i
            className="bi bi-person-circle"
            style={{ fontSize: "36px", marginBottom: "6px", color: "#9db4ff" }}
          ></i>
          <div className="name">Dr. HOD Name</div>
          <div className="meta">HOD001</div>
          <div className="meta">CSE Department</div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ marginLeft: "230px", marginTop: "60px", padding: "30px" }}>
        <h3 className="mb-4">👋 Welcome, HOD</h3>

        {/* SUMMARY CARDS */}
        <div className="row g-4 mb-4">
          <div className="col-md-3">
            <div className="card p-3 text-center" style={{ borderRadius: "14px", boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}>
              <i className="bi bi-envelope-check" style={{ fontSize: "32px", color: "#4b6cb7" }}></i>
              <h6 className="mt-2">Pending Leaves</h6>
              <h4 className="fw-bold text-primary">{leaves.length}</h4>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 text-center" style={{ borderRadius: "14px", boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}>
              <i className="bi bi-people" style={{ fontSize: "32px", color: "#4b6cb7" }}></i>
              <h6 className="mt-2">Total Students</h6>
              <h4 className="fw-bold">360</h4>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 text-center" style={{ borderRadius: "14px", boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}>
              <i className="bi bi-calendar-check" style={{ fontSize: "32px", color: "#4b6cb7" }}></i>
              <h6 className="mt-2">Avg Attendance</h6>
              <h4 className="fw-bold text-success">86%</h4>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 text-center" style={{ borderRadius: "14px", boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}>
              <i className="bi bi-clock-history" style={{ fontSize: "32px", color: "#4b6cb7" }}></i>
              <h6 className="mt-2">Recent Activity</h6>
              <h4 className="fw-bold">6</h4>
            </div>
          </div>
        </div>

        {/* RECENT LEAVES TABLE */}
        <div className="card p-4" style={{ borderRadius: "14px", boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}>
          <h5 className="mb-3">📝 Recent Leave Requests</h5>
          <div className="table-responsive">
            <table className="table table-bordered text-center">
              <thead style={{ background: "#4b6cb7", color: "white" }}>
                <tr>
                  <th>Roll No</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Reason</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {leaves.length === 0 ? (
                  <tr>
                    <td colSpan={5}>No pending leaves 🎉</td>
                  </tr>
                ) : (
                  leaves.map((leave) => (
                    <tr key={leave.id}>
                      <td>{leave.student_id}</td>
                      <td>{leave.from_date}</td>
                      <td>{leave.to_date}</td>
                      <td>{leave.reason}</td>
                      <td>
                        <button className="btn btn-success btn-sm me-2" onClick={() => approveLeave(leave.id)}>Approve</button>
                        <button className="btn btn-danger btn-sm" onClick={() => rejectLeave(leave.id)}>Reject</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HodDashboard;

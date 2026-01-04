// src/pages/HodSeating.jsx
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const HodSeating = () => {
  const exams = [
    { exam: "Mid Exam", cls: "CSE – II A", date: "22-10-2025", rooms: "C-101, C-102", status: "Completed" },
    { exam: "Mid Exam", cls: "CSE – II B", date: "22-10-2025", rooms: "C-103, C-104", status: "Completed" },
    { exam: "Internal Test", cls: "CSE – III A", date: "24-10-2025", rooms: "—", status: "Pending" },
  ];

  const sidebarLinks = [
    { name: "Dashboard", icon: "bi-speedometer2", href: "/hod-dashboard" },
    { name: "Leave Approvals", icon: "bi-envelope-check", href: "/hod-leave" },
    { name: "Attendance Analytics", icon: "bi-calendar-check", href: "/hod-attendance" },
    { name: "Marks Analytics", icon: "bi-bar-chart-fill", href: "/hod-marks" },
    { name: "Exam Seating", icon: "bi-grid-3x3-gap", href: "/hod-seating", active: true },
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
              background: link.active ? "#4b6cb7" : "transparent",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#4b6cb7")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = link.active ? "#4b6cb7" : "transparent")
            }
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
        <h3 className="mb-4">🪑 Exam Seating Status</h3>

        {/* SUMMARY CARDS */}
        <div className="row g-4 mb-4">
          <div className="col-md-4">
            <div
              className="card p-3 text-center"
              style={{ borderRadius: "14px", boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}
            >
              <h6>Total Exams</h6>
              <h3 className="fw-bold">5</h3>
            </div>
          </div>
          <div className="col-md-4">
            <div
              className="card p-3 text-center"
              style={{ borderRadius: "14px", boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}
            >
              <h6>Seating Completed</h6>
              <h3 className="fw-bold text-success">4</h3>
            </div>
          </div>
          <div className="col-md-4">
            <div
              className="card p-3 text-center"
              style={{ borderRadius: "14px", boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}
            >
              <h6>Pending</h6>
              <h3 className="fw-bold text-warning">1</h3>
            </div>
          </div>
        </div>

        {/* EXAM SEATING TABLE */}
        <div className="card p-4" style={{ borderRadius: "14px", boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}>
          <h5 className="mb-3">📋 Exam Seating Overview</h5>
          <div className="table-responsive">
            <table className="table table-bordered text-center align-middle">
              <thead style={{ background: "#4b6cb7", color: "white" }}>
                <tr>
                  <th>Exam</th>
                  <th>Class</th>
                  <th>Date</th>
                  <th>Rooms Used</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {exams.map((e, idx) => (
                  <tr key={idx}>
                    <td>{e.exam}</td>
                    <td>{e.cls}</td>
                    <td>{e.date}</td>
                    <td>{e.rooms}</td>
                    <td>
                      <span
                        className={`badge-status ${e.status === "Completed" ? "completed" : "pending"}`}
                        style={{
                          padding: "6px 12px",
                          borderRadius: "20px",
                          fontSize: "12px",
                          fontWeight: "600",
                          background: e.status === "Completed" ? "#d4edda" : "#fff3cd",
                          color: e.status === "Completed" ? "#155724" : "#856404",
                        }}
                      >
                        {e.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HodSeating;

import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const HodAttendance = () => {
  // Sample data for frontend display
  const classes = [
    { name: "CSE – II A", total: 60, avg: 91, color: "success" },
    { name: "CSE – II B", total: 60, avg: 84, color: "warning" },
    { name: "CSE – III A", total: 60, avg: 72, color: "danger" },
  ];

  const lowAttendance = [
    { roll: "23241A67D2", name: "Akhilesh Teja", cls: "CSE – III A", percent: 68 },
    { roll: "23241A67D9", name: "Sneha Reddy", cls: "CSE – II B", percent: 71 },
  ];

  // Sidebar links
  const sidebarLinks = [
    { name: "Dashboard", icon: "bi-speedometer2", href: "/hod-dashboard" },
    { name: "Leave Approvals", icon: "bi-envelope-check", href: "/hod-leave", active: true },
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
        <h3 className="mb-4">📊 Attendance Analytics</h3>

        {/* SUMMARY CARDS */}
        <div className="row g-4 mb-4">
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
              <i className="bi bi-exclamation-triangle" style={{ fontSize: "32px", color: "#4b6cb7" }}></i>
              <h6 className="mt-2">Low Attendance</h6>
              <h4 className="fw-bold text-danger">42</h4>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 text-center" style={{ borderRadius: "14px", boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}>
              <i className="bi bi-clock-history" style={{ fontSize: "32px", color: "#4b6cb7" }}></i>
              <h6 className="mt-2">Periods Today</h6>
              <h4 className="fw-bold">6</h4>
            </div>
          </div>
        </div>

        {/* CLASS-WISE ATTENDANCE */}
        <div className="card p-4 mb-4" style={{ borderRadius: "14px", boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}>
          <h5 className="mb-3">🏫 Class-wise Attendance</h5>
          <div className="table-responsive">
            <table className="table table-bordered text-center">
              <thead style={{ background: "#4b6cb7", color: "white" }}>
                <tr>
                  <th>Class</th>
                  <th>Total Students</th>
                  <th>Avg Attendance</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {classes.map((cls, idx) => (
                  <tr key={idx}>
                    <td>{cls.name}</td>
                    <td>{cls.total}</td>
                    <td>{cls.avg}%</td>
                    <td>
                      <div className="progress" style={{ height: "10px", borderRadius: "20px" }}>
                        <div className={`progress-bar bg-${cls.color}`} style={{ width: `${cls.avg}%` }}></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* LOW ATTENDANCE STUDENTS */}
        <div className="card p-4" style={{ borderRadius: "14px", boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}>
          <h5 className="mb-3">🚨 Students Below 75%</h5>
          <div className="table-responsive">
            <table className="table table-bordered text-center">
              <thead style={{ background: "#4b6cb7", color: "white" }}>
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Class</th>
                  <th>Attendance %</th>
                </tr>
              </thead>
              <tbody>
                {lowAttendance.map((s, idx) => (
                  <tr key={idx}>
                    <td>{s.roll}</td>
                    <td>{s.name}</td>
                    <td>{s.cls}</td>
                    <td className="text-danger fw-bold">{s.percent}%</td>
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

export default HodAttendance;

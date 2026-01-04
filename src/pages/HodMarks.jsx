import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { NavLink } from "react-router-dom";

const HodMarks = () => {
  const summaryCards = [
    { icon: "bi-people", title: "Students Evaluated", value: 360 },
    { icon: "bi-graph-up-arrow", title: "Class Average", value: "74%", color: "text-success" },
    { icon: "bi-emoji-frown", title: "Below 40%", value: 28, color: "text-danger" },
    { icon: "bi-award", title: "Top Performers", value: 42, color: "text-primary" },
  ];

  const classWise = [
    { className: "CSE – II A", exam: "Mid Exam", avg: 78, color: "bg-success" },
    { className: "CSE – II B", exam: "Mid Exam", avg: 69, color: "bg-warning" },
    { className: "CSE – III A", exam: "Mid Exam", avg: 61, color: "bg-danger" },
  ];

  const lowPerformers = [
    { roll: "23241A67D4", name: "Rahul Verma", className: "CSE – III A", marks: 34 },
    { roll: "23241A67D11", name: "Anjali Sharma", className: "CSE – II B", marks: 38 },
  ];

  return (
    <div style={{ fontFamily: '"Segoe UI", sans-serif', background: "#f4f6fb" }}>
      {/* NAVBAR */}
      <nav className="navbar px-4 d-flex align-items-center" style={navStyle}>
        <span className="navbar-brand text-white fw-bold">CampusBuddy | HOD</span>
      </nav>

      {/* SIDEBAR */}
      <div style={sidebarStyle}>
        <SidebarLink to="/hod-dashboard" icon="bi-speedometer2" label="Dashboard" />
        <SidebarLink to="/hod-leave" icon="bi-envelope-check" label="Leave Approvals" />
        <SidebarLink to="/hod-attendance" icon="bi-calendar-check" label="Attendance" />
        <SidebarLink to="/hod-marks" icon="bi-bar-chart-fill" label="Marks" />
        <SidebarLink to="/hod-seating" icon="bi-grid-3x3-gap" label="Exam Seating" />
        <SidebarLink to="/login" icon="bi-box-arrow-right" label="Logout" />

        {/* PROFILE (INLINE) */}
        <div
          className="mt-auto text-center text-white"
          style={{
            padding: "18px",
            borderTop: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <i
            className="bi bi-person-circle"
            style={{ fontSize: "36px", color: "#9db4ff" }}
          ></i>
          <div className="fw-bold mt-2">Dr. HOD Name</div>
          <div style={{ fontSize: "13px", opacity: 0.85 }}>HOD001</div>
          <div style={{ fontSize: "13px", opacity: 0.85 }}>CSE Department</div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main style={mainStyle}>
        <h3 className="mb-4">📈 Marks Analytics</h3>

        {/* SUMMARY */}
        <div className="row g-4 mb-4">
          {summaryCards.map((c, i) => (
            <div key={i} className="col-md-3">
              <div className="card text-center p-3" style={cardStyle}>
                <i className={`bi ${c.icon}`} style={{ fontSize: 32 }}></i>
                <h6 className="mt-2">{c.title}</h6>
                <h4 className={`fw-bold ${c.color || ""}`}>{c.value}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* CLASS WISE */}
        <div className="card p-4 mb-4" style={cardStyle}>
          <h5>🏫 Class-wise Performance</h5>
          <table className="table table-bordered text-center mt-3">
            <thead style={{ background: "#4b6cb7", color: "#fff" }}>
              <tr>
                <th>Class</th>
                <th>Exam</th>
                <th>Avg %</th>
                <th>Performance</th>
              </tr>
            </thead>
            <tbody>
              {classWise.map((c, i) => (
                <tr key={i}>
                  <td>{c.className}</td>
                  <td>{c.exam}</td>
                  <td>{c.avg}%</td>
                  <td>
                    <div className="progress">
                      <div
                        className={`progress-bar ${c.color}`}
                        style={{ width: `${c.avg}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* LOW PERFORMERS */}
        <div className="card p-4" style={cardStyle}>
          <h5>🚨 Students Below 40%</h5>
          <table className="table table-bordered text-center mt-3">
            <thead style={{ background: "#4b6cb7", color: "#fff" }}>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Class</th>
                <th>Marks</th>
              </tr>
            </thead>
            <tbody>
              {lowPerformers.map((s, i) => (
                <tr key={i}>
                  <td>{s.roll}</td>
                  <td>{s.name}</td>
                  <td>{s.className}</td>
                  <td className="text-danger fw-bold">{s.marks}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default HodMarks;

/* ===== STYLES ===== */
const navStyle = {
  background: "linear-gradient(90deg,#4b6cb7,#182848)",
  position: "fixed",
  top: 0,
  width: "100%",
  height: "60px",
  zIndex: 1000,
};

const sidebarStyle = {
  position: "fixed",
  top: "60px",
  width: "230px",
  height: "calc(100vh - 60px)",
  background: "#182848",
  paddingTop: "20px",
  display: "flex",
  flexDirection: "column",
};

const mainStyle = {
  marginLeft: "230px",
  marginTop: "60px",
  padding: "30px",
};

const cardStyle = {
  borderRadius: "14px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
};

const SidebarLink = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `text-decoration-none px-3 py-2 mx-2 rounded ${
        isActive ? "bg-primary text-white" : "text-light"
      }`
    }
  >
    <i className={`bi ${icon} me-2`} />
    {label}
  </NavLink>
);

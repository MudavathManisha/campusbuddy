import { Link } from "react-router-dom";

export default function StudentMarks() {
  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: "Segoe UI", sans-serif;
          background-color: #f5f7fb;
        }

        .top-navbar {
          height: 60px;
          background: linear-gradient(135deg, #6f42c1, #4c6ef5);
          color: white;
          padding: 0 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 1000;
        }

        .top-navbar span {
          font-weight: 600;
          font-size: 18px;
        }

        .sidebar {
          position: fixed;
          top: 60px;
          left: 0;
          width: 230px;
          height: calc(100vh - 60px);
          background: #fff;
          padding-top: 20px;
          border-right: 1px solid #eee;
        }

        .sidebar a {
          display: block;
          padding: 12px 20px;
          color: #333;
          text-decoration: none;
          font-weight: 500;
        }

        .sidebar a.active,
        .sidebar a:hover {
          background: #f0ebff;
          color: #6f42c1;
        }

        .main-content {
          margin-left: 230px;
          padding: 100px 30px 30px;
        }

        .page-title {
          font-weight: 600;
          margin-bottom: 20px;
          color: #111827;
        }

        .summary-card {
          background: linear-gradient(135deg, #4f46e5, #6366f1);
          color: white;
          border-radius: 14px;
          padding: 20px;
        }

        .card-box {
          background: white;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }

        .badge-pass {
          background-color: #d1fae5;
          color: #065f46;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 13px;
        }

        .badge-fail {
          background-color: #fee2e2;
          color: #991b1b;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 13px;
        }

        @media (max-width: 768px) {
          .sidebar {
            display: none;
          }
          .main-content {
            margin-left: 0;
            padding: 100px 20px;
          }
        }
      `}</style>

      {/* NAVBAR */}
      <div className="top-navbar">
        <span>🧠 CampusBuddy</span>
        <div>
          <i className="bi bi-bell me-3"></i>
          <span className="fw-semibold">Student</span>
        </div>
      </div>

      {/* SIDEBAR */}
      <div className="sidebar">
        <Link to="/student-dashboard">Dashboard</Link>
        <Link to="/student-attendance">Attendance</Link>
        <Link to="/student-marks" className="active">Marks</Link>
        <Link to="/student-leave">Leave</Link>
        <Link to="/student-exam-seating">Exam Seating</Link>
        <Link to="/login" className="text-danger">
          <i className="bi bi-box-arrow-right me-2"></i>Logout
        </Link>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        <h3 className="page-title">📊 Marks Overview</h3>

        {/* SUMMARY */}
        <div className="row mb-4">
          <div className="col-md-4 mb-3">
            <div className="summary-card">
              <p>Total Subjects</p>
              <h4>6</h4>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="summary-card">
              <p>Average Percentage</p>
              <h4>78%</h4>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="summary-card">
              <p>Result Status</p>
              <h4>PASS</h4>
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="card-box">
          <h5 className="mb-3">Subject-wise Marks</h5>

          <div className="table-responsive">
            <table className="table align-middle">
              <thead className="table-light">
                <tr>
                  <th>Subject</th>
                  <th>Internal</th>
                  <th>Midterm</th>
                  <th>End Sem</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Mathematics</td>
                  <td>18</td>
                  <td>22</td>
                  <td>45</td>
                  <td>85</td>
                  <td><span className="badge-pass">Pass</span></td>
                </tr>
                <tr>
                  <td>Operating Systems</td>
                  <td>16</td>
                  <td>20</td>
                  <td>40</td>
                  <td>76</td>
                  <td><span className="badge-pass">Pass</span></td>
                </tr>
                <tr>
                  <td>Computer Networks</td>
                  <td>12</td>
                  <td>15</td>
                  <td>28</td>
                  <td>55</td>
                  <td><span className="badge-fail">Fail</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

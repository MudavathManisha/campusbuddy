export default function StudentLeave() {
  return (
    <>
      {/* INLINE CSS */}
      <style>{`
        body {
          background: #f4f6fb;
          font-family: "Segoe UI", sans-serif;
        }

        /* NAVBAR */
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

        /* SIDEBAR */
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

        .sidebar a:hover,
        .sidebar a.active {
          background: #f0ebff;
          color: #6f42c1;
          border-left: 4px solid #6f42c1;
        }

        .logout {
          margin-top: 30px;
          color: #dc3545;
        }

        /* CONTENT */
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
      `}</style>

      {/* NAVBAR */}
      <div className="top-navbar">
        <span>🧠 CampusBuddy</span>
        <div>
          <span>Student</span>
        </div>
      </div>

      {/* SIDEBAR */}
      <div className="sidebar">
        <a href="/student-dashboard">Dashboard</a>
        <a href="/student-attendance">Attendance</a>
        <a href="/student-marks">Marks</a>
        <a className="active" href="/student-leave">Leave</a>
        <a href="/student-exam-seating">Exam Seating</a>
        <a href="/login" className="text-danger">
          <i className="bi bi-box-arrow-right me-2"></i>Logout
        </a>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        {/* APPLY LEAVE */}
        <div className="card p-4 mb-4">
          <h4>📩 Apply for Leave</h4>

          <form>
            <div className="row mb-3">
              <div className="col">
                <label>From</label>
                <input type="date" className="form-control" />
              </div>
              <div className="col">
                <label>To</label>
                <input type="date" className="form-control" />
              </div>
            </div>

            <div className="mb-3">
              <label>Reason</label>
              <select className="form-control">
                <option>Select</option>
                <option>Medical</option>
                <option>Personal</option>
                <option>Emergency</option>
              </select>
            </div>

            <div className="mb-3">
              <label>Notes</label>
              <textarea className="form-control" />
            </div>

            <button className="btn btn-primary" type="button">
              Submit Leave
            </button>
          </form>
        </div>

        {/* LEAVE HISTORY */}
        <div className="card p-4">
          <h4>📜 My Leave History</h4>

          <table className="table table-bordered text-center">
            <thead className="table-dark">
              <tr>
                <th>From</th>
                <th>To</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2024-02-10</td>
                <td>2024-02-12</td>
                <td>Medical</td>
                <td>
                  <span className="badge bg-warning text-dark">Pending</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

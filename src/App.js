import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import FacultyDashboard from "./pages/FacultyDashboard";
import HodDashboard from "./pages/HodDashboard";
import StudentAttendance from "./pages/StudentAttendance";
import StudentMarks from "./pages/StudentMarks";
import StudentLeave from "./pages/StudentLeave";
import StudentExamSeating from "./pages/StudentExamSeating";
import FacultyAttendance from "./pages/FacultyAttendance";
import FacultyMarks from "./pages/FacultyMarks";
import FacultySeating from "./pages/FacultySeating";
import HodAttendance from "./pages/HodAttendance";
import HodLeave from "./pages/HodLeave";
import HodMarks from "./pages/HodMarks";
import HodSeating from "./pages/HodSeating";







function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
         <Route path="/faculty-dashboard" element={<FacultyDashboard />} />
          <Route path="/hod-dashboard" element={<HodDashboard />} />
          <Route path="/student-attendance" element={<StudentAttendance />} />
          <Route path="/student-marks" element={<StudentMarks />} />
          <Route path="/student-leave" element={<StudentLeave />} />
          
          <Route
  path="/student-exam-seating"
  element={<StudentExamSeating />}
  
/>
<Route path="/faculty-attendance" element={<FacultyAttendance />} />


// inside Routes
<Route path="/faculty-marks" element={<FacultyMarks />} />
<Route path="/faculty-seating" element={<FacultySeating />} />
<Route path="/hod-attendance" element={<HodAttendance />} />

<Route path="/hod-leave" element={<HodLeave />} />
<Route path="/hod-marks"element={<HodMarks />} />
<Route path="/hod-seating" element={<HodSeating />} />
        

      </Routes>
    </BrowserRouter>
  );
}

export default App;

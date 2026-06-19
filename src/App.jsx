import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import StudentDashboard from "./dashboards/StudentDashboard";
import TeacherDashboard from "./dashboards/TeacherDashboard";
import AdminDashboard from "./dashboards/AdminDashboard";
import MyCourses from "./pages/MyCourses";
import TeacherMyCourses from "./pages/TeacherMyCourses";
import TeacherRegister from "./pages/TeacherRegister";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/student"
          element={<StudentDashboard />}
        />

        <Route
          path="/teacher"
          element={<TeacherDashboard />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />
        <Route
    path="/my-courses"
    element={<MyCourses />}
/>
      <Route
    path="/teacher/my-courses"
    element={<TeacherMyCourses />}
/>
      <Route
  path="/admin"
  element={<AdminDashboard />}
/>
<Route
    path="/teacher-register"
    element={<TeacherRegister />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
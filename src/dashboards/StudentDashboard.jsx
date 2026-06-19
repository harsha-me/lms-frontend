import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
function StudentDashboard() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {

    fetchCourses();

  }, []);

  const fetchCourses = async () => {

    try {

      const response = await api.get("/courses");

      setCourses(response.data);

    } catch (error) {

      console.log(error);

    }
  };
const enrollCourse = async (courseId) => {

  try {

    const response = await api.post(
      "/enrollments",
      {
        courseId
      }
    );

    alert(response.data);

  } catch (error) {

    alert("Enrollment Failed");
  }
};
  return (
  <>
    <Navbar />

    <div style={{ padding: "20px" }}>

      <h1>Available Courses</h1>

      {courses.map((course) => (

        <div
          key={course.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px"
          }}
        >
          <h3>{course.title}</h3>

          <p>{course.description}</p>

          <p>₹ {course.price}</p>

          <button
            onClick={() => enrollCourse(course.id)}
          >
            Enroll
          </button>

        </div>

      ))}

    </div>
  </>
);
}

export default StudentDashboard;
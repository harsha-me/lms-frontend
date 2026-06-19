import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function MyCourses() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {

    try {

      const response =
        await api.get("/enrollments/my-courses");

      setCourses(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>

        <h1>My Courses</h1>

        {courses.map((course, index) => (

          <div
            key={index}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px"
            }}
          >
            <h3>{course.courseTitle}</h3>

            <p>
              Teacher:
              {" "}
              {course.teacherName}
            </p>

            <p>
              Price:
              {" "}
              ₹{course.price}
            </p>

          </div>

        ))}

      </div>
    </>
  );
}

export default MyCourses;
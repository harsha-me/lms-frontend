import { useEffect, useState } from "react";
import api from "../services/api";

function TeacherMyCourses() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {

    try {

      const response =
        await api.get("/courses/my-courses");

      setCourses(response.data);

    } catch (error) {

      console.log(error);
    }
  };
const deleteCourse = async (id) => {

  try {

    const response =
      await api.delete(`/courses/${id}`);

    alert(response.data);

    fetchCourses();

  } catch (error) {

    alert("Delete Failed");
  }
};
const editCourse = async (course) => {

  const title =
    prompt("Enter Title", course.title);

  const description =
    prompt(
      "Enter Description",
      course.description
    );

  const price =
    prompt(
      "Enter Price",
      course.price
    );

  try {

    const response =
      await api.put(
        `/courses/${course.id}`,
        {
          title,
          description,
          price
        }
      );

    alert(response.data);

    fetchCourses();

  } catch (error) {

    alert("Update Failed");
  }
};
  return (
    <div style={{ padding: "20px" }}>

      <h1>My Courses</h1>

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
  onClick={() =>
    editCourse(course)
  }
>
  Edit Course
</button>
          <button
  onClick={() =>
    deleteCourse(course.id)
  }
>
  Delete Course
</button>

        </div>

      ))}

    </div>
  );
}

export default TeacherMyCourses;
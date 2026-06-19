import { useState } from "react";
import api from "../services/api";

function TeacherDashboard() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const createCourse = async () => {

    try {

      const response = await api.post(
        "/courses",
        {
          title,
          description,
          price
        }
      );

      alert(response.data);

    } catch (error) {

      alert("Course Creation Failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Teacher Dashboard</h1>

      <input
        placeholder="Course Title"
        onChange={(e) =>
          setTitle(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Description"
        onChange={(e) =>
          setDescription(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Price"
        onChange={(e) =>
          setPrice(e.target.value)}
      />
      <button
  onClick={() =>
    window.location.href =
      "/teacher/my-courses"
  }
>
  View My Courses
</button>

      <br /><br />

      <button onClick={createCourse}>
        Create Course
      </button>

    </div>
  );
}

export default TeacherDashboard;
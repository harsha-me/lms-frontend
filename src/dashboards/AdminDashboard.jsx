import { useEffect, useState } from "react";
import api from "../services/api";

function AdminDashboard() {

  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    fetchPendingTeachers();
  }, []);

  const fetchPendingTeachers = async () => {

    try {

      const response =
        await api.get("/admin/teachers/pending");

      setTeachers(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const approveTeacher = async (id) => {

    try {

      const response =
        await api.put(`/admin/teachers/${id}/approve`);

      alert(response.data);

      fetchPendingTeachers();

    } catch (error) {

      alert("Approval Failed");
    }
  };

  const rejectTeacher = async (id) => {

    try {

      const response =
        await api.put(`/admin/teachers/${id}/reject`);

      alert(response.data);

      fetchPendingTeachers();

    } catch (error) {

      alert("Reject Failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Admin Dashboard</h1>

      {teachers.map((teacher) => (

        <div
          key={teacher.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px"
          }}
        >
          <h3>{teacher.name}</h3>

          <p>{teacher.email}</p>

          <button
            onClick={() =>
              approveTeacher(teacher.id)
            }
          >
            Approve
          </button>

          <button
            onClick={() =>
              rejectTeacher(teacher.id)
            }
            style={{ marginLeft: "10px" }}
          >
            Reject
          </button>

        </div>

      ))}

    </div>
  );
}

export default AdminDashboard;
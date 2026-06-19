import { Link } from "react-router-dom";

function Navbar() {

  return (
    <div
      style={{
        padding: "15px",
        background: "#1976d2",
        display: "flex",
        gap: "20px"
      }}
    >
      <Link
        to="/student"
        style={{
          color: "white",
          textDecoration: "none"
        }}
      >
        Courses
      </Link>

      <Link
        to="/my-courses"
        style={{
          color: "white",
          textDecoration: "none"
        }}
      >
        My Courses
      </Link>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Navbar;
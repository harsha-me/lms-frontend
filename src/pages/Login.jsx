import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography
} from "@mui/material";

import api from "../services/api";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {

    try {

      const response = await api.post(
        "/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem(
        "token",
        response.data.token
      );
      if(response.data.role === "STUDENT"){
    navigate("/student");
}
else if(response.data.role === "TEACHER"){
    navigate("/teacher");
}
else{
    navigate("/admin");
}
      alert("Login Success");

    } catch (error) {

      alert("Login Failed");
    }
  };

  return (
    <Container maxWidth="sm">

      <Paper
        elevation={5}
        sx={{
          padding: 4,
          marginTop: 10
        }}
      >

        <Typography
          variant="h4"
          align="center"
          gutterBottom
        >
          LMS Login
        </Typography>

        <TextField
          fullWidth
          label="Email"
          margin="normal"
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <TextField
          fullWidth
          type="password"
          label="Password"
          margin="normal"
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2 }}
          onClick={handleLogin}
        >
          Login
        </Button>

      </Paper>  

    </Container>
  );
}

export default Login;
import { Button, TextField } from "@mui/material";
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [inputs, setInputs] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const loginHandler = () => {
    axios
      .post("http://localhost:3006/api/user/login", inputs)
      .then((res) => {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        alert("Login successful");
        navigate("/");
      })
      .catch((err) => {
        alert(err.response?.data?.error || "Login failed");
      });
  };

  return (
    <div style={{ marginTop: "3%", textAlign: "center" }}>
      <TextField
        variant="outlined"
        label="Email"
        onChange={inputHandler}
        name="email"
        value={inputs.email}
      />
      <br />
      <br />
      <TextField
        variant="outlined"
        label="Password"
        type="password"
        onChange={inputHandler}
        name="password"
        value={inputs.password}
      />
      <br />
      <br />
      <Button variant="contained" color="primary" onClick={loginHandler}>
        Login
      </Button>
    </div>
  );
};

export default Login;
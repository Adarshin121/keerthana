import { Button, TextField } from "@mui/material";
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    branch: "",
    year: "",
  });
  const navigate = useNavigate();

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const signupHandler = () => {
    axios
      .post("http://localhost:3006/api/user/signup", inputs)
      .then((res) => {
        alert("User created successfully");
        navigate("/login");
      })
      .catch((err) => {
        alert(err.response?.data?.error || "Signup failed");
      });
  };

  return (
    <div style={{ marginTop: "3%", textAlign: "center" }}>
      <TextField
        variant="outlined"
        label="Name"
        onChange={inputHandler}
        name="name"
        value={inputs.name}
      />
      <br />
      <br />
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
      <TextField
        variant="outlined"
        label="Phone"
        onChange={inputHandler}
        name="phone"
        value={inputs.phone}
      />
      <br />
      <br />
      <TextField
        variant="outlined"
        label="Branch"
        onChange={inputHandler}
        name="branch"
        value={inputs.branch}
      />
      <br />
      <br />
      <TextField
        variant="outlined"
        label="Year"
        onChange={inputHandler}
        name="year"
        value={inputs.year}
      />
      <br />
      <br />
      <Button variant="contained" color="primary" onClick={signupHandler}>
        Signup
      </Button>
    </div>
  );
};

export default Signup;
import { Button, TextField } from "@mui/material";
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddPost = () => {
  const [inputs, setInputs] = useState({ title: "", description: "" });
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const addPostHandler = () => {
    const postData = {
      ...inputs,
      userId: user._id,
    };

    axios
      .post("http://localhost:3006/api/posts/add", postData)
      .then((res) => {
        alert("Post created successfully");
        navigate("/posts");
      })
      .catch((err) => {
        alert(err.response?.data?.error || "Failed to create post");
      });
  };

  return (
    <div style={{ marginTop: "3%", textAlign: "center" }}>
      <TextField
        variant="outlined"
        label="Title"
        onChange={inputHandler}
        name="title"
        value={inputs.title}
      />
      <br />
      <br />
      <TextField
        variant="outlined"
        label="Description"
        multiline
        rows={4}
        onChange={inputHandler}
        name="description"
        value={inputs.description}
      />
      <br />
      <br />
      <Button variant="contained" color="primary" onClick={addPostHandler}>
        Post
      </Button>
    </div>
  );
};

export default AddPost;
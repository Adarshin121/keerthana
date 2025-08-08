import React, { useState } from "react";
import { Button, Tabs, Tab, Box } from "@mui/material";
import { Link } from "react-router-dom";
import PostList from "../Post/PostList";


const Posts = () => {
  const [tabValue, setTabValue] = useState("all");
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
        >
          <Tab label="All Posts" value="all" />
          <Tab label="Branch Posts" value="branch" />
        </Tabs>
        <Button
          variant="contained"
          component={Link}
          to="/add-post"
          sx={{ height: "fit-content" }}
        >
          Add Post
        </Button>
      </Box>

      {tabValue === "all" ? (
        <PostList type="user" value={user._id} />
      ) : (
        <PostList type="branch" value={user.branch} />
      )}
    </div>
  );
};

export default Posts;
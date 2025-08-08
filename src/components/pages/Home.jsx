import React from "react";
import Profile from "../User/Profile";
import PostList from "../Post/PostList";


const Home = () => {
  return (
    <div>
      <Profile />
      <h2>Your Posts</h2>
      <PostList type="user" />
    </div>
  );
};

export default Home;
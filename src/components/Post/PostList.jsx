import React, { useEffect, useState } from "react";
import axios from "axios";
import PostCard from "./PostCard";

const PostList = ({ type, value }) => {
  const [posts, setPosts] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        let url = "";
        if (type === "user") {
          url = `http://localhost:3006/api/posts/user/${user._id}`;
        } else if (type === "branch") {
          url = `http://localhost:3006/api/posts/branch/${value}`;
        }

        const res = await axios.get(url);
        setPosts(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchPosts();
  }, [type, value]);

  const handleLike = async (postId) => {
    try {
      await axios.post(`http://localhost:3006/api/posts/like/${postId}`, {
        userId: user._id,
      });
      setPosts(
        posts.map((post) =>
          post._id === postId
            ? { ...post, likes: [...post.likes, user._id] }
            : post
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleComment = async (postId, text) => {
    try {
      await axios.post(`http://localhost:3006/api/posts/comment/${postId}`, {
        userId: user._id,
        text,
      });
      setPosts(
        posts.map((post) =>
          post._id === postId
            ? {
                ...post,
                comments: [
                  ...post.comments,
                  { userId: user, text, createdAt: new Date() },
                ],
              }
            : post
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      {posts.map((post) => (
        <PostCard
          key={post._id}
          post={post}
          onLike={handleLike}
          onComment={handleComment}
        />
      ))}
    </div>
  );
};

export default PostList;
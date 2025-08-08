import {
  Card,
  CardContent,
  Typography,
  CardActions,
  Button,
  Avatar,
} from "@mui/material";
import axios from "axios";
import React, { useState } from "react";

const PostCard = ({ post, onLike, onComment }) => {
  const [comment, setComment] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));

  const handleCommentSubmit = () => {
    onComment(post._id, comment);
    setComment("");
  };

  return (
    <Card sx={{ marginBottom: 2 }}>
      <CardContent>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 10 }}>
          <Avatar src={post.userId.profilePic} />
          <Typography variant="h6" style={{ marginLeft: 10 }}>
            {post.userId.name} ({post.userId.branch})
          </Typography>
        </div>
        <Typography variant="h5">{post.title}</Typography>
        <Typography variant="body1">{post.description}</Typography>
        <Typography variant="body2" color="text.secondary">
          {post.likes.length} likes • {post.comments.length} comments
        </Typography>
      </CardContent>
      <CardActions>
        <Button
          size="small"
          onClick={() => onLike(post._id)}
          disabled={post.likes.includes(user._id)}
        >
          Like
        </Button>
        <TextField
          size="small"
          placeholder="Add a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <Button size="small" onClick={handleCommentSubmit}>
          Post
        </Button>
      </CardActions>
      {post.comments.map((comment, index) => (
        <Typography key={index} variant="body2" style={{ padding: "0 16px" }}>
          <strong>{comment.userId.name}:</strong> {comment.text}
        </Typography>
      ))}
    </Card>
  );
};

export default PostCard;
import {
  Card,
  CardContent,
  Typography,
  CardActions,
  Button,
  Avatar,
} from "@mui/material";
import React from "react";

const UserCard = ({ user, onSendRequest, onAcceptRequest }) => {
  const currentUser = JSON.parse(localStorage.getItem("user"));

  const isConnected = user.connections.includes(currentUser._id);
  const requestSent = user.requestsReceived.includes(currentUser._id);
  const requestReceived = user.requestsSent.includes(currentUser._id);

  return (
    <Card sx={{ marginBottom: 2 }}>
      <CardContent>
        <div style={{ display: "flex", alignItems: "center" }}>
          <Avatar src={user.profilePic} />
          <div style={{ marginLeft: 10 }}>
            <Typography variant="h6">{user.name}</Typography>
            <Typography variant="body2">
              {user.branch} • {user.year}
            </Typography>
          </div>
        </div>
        <Typography variant="body2" sx={{ mt: 1 }}>
          {user.bio}
        </Typography>
      </CardContent>
      <CardActions>
        {isConnected ? (
          <Button size="small" disabled>
            Connected
          </Button>
        ) : requestSent ? (
          <Button size="small" disabled>
            Request Sent
          </Button>
        ) : requestReceived ? (
          <Button
            size="small"
            onClick={() => onAcceptRequest(currentUser._id, user._id)}
          >
            Accept Request
          </Button>
        ) : (
          <Button
            size="small"
            onClick={() => onSendRequest(currentUser._id, user._id)}
          >
            Connect
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default UserCard;
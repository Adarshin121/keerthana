import React, { useEffect, useState } from "react";
import axios from "axios";
import UserCard from "./UserCard";

const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:3006/api/user");
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUsers();
  }, []);

  const handleSendRequest = async (fromId, toId) => {
    try {
      await axios.post("http://localhost:3006/api/user/send-request", {
        fromId,
        toId,
      });
      setUsers(
        users.map((user) =>
          user._id === toId
            ? { ...user, requestsReceived: [...user.requestsReceived, fromId] }
            : user
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleAcceptRequest = async (fromId, toId) => {
    try {
      await axios.post("http://localhost:3006/api/user/accept-request", {
        fromId,
        toId,
      });
      setUsers(
        users.map((user) =>
          user._id === toId
            ? {
                ...user,
                connections: [...user.connections, fromId],
                requestsSent: user.requestsSent.filter((id) => id !== fromId),
              }
            : user
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      {users.map((user) => (
        <UserCard
          key={user._id}
          user={user}
          onSendRequest={handleSendRequest}
          onAcceptRequest={handleAcceptRequest}
        />
      ))}
    </div>
  );
};

export default UserList;
import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Button,
  TextField,
} from "@mui/material";
import React, { useState, useEffect } from "react";
import axios from "axios";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [inputs, setInputs] = useState({});

  useEffect(() => {
    const fetchUser = async () => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      try {
        const res = await axios.get(
          `http://localhost:3006/api/user/${storedUser._id}`
        );
        setUser(res.data);
        setInputs(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUser();
  }, []);

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const updateProfile = async () => {
    try {
      const res = await axios.put(
        `http://localhost:3006/api/user/${user._id}`,
        inputs
      );
      setUser(res.data.updated);
      localStorage.setItem("user", JSON.stringify(res.data.updated));
      setEditMode(false);
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) return <div>Loading...</div>;

  return (
    <Card>
      <CardContent>
        <div style={{ display: "flex", alignItems: "center" }}>
          <Avatar src={user.profilePic} sx={{ width: 100, height: 100 }} />
          <div style={{ marginLeft: 20 }}>
            {editMode ? (
              <>
                <TextField
                  name="name"
                  value={inputs.name}
                  onChange={inputHandler}
                />
                <TextField
                  name="bio"
                  value={inputs.bio}
                  onChange={inputHandler}
                  multiline
                  rows={2}
                />
              </>
            ) : (
              <>
                <Typography variant="h4">{user.name}</Typography>
                <Typography variant="body1">{user.bio}</Typography>
              </>
            )}
          </div>
        </div>
        <Typography variant="body2" sx={{ mt: 2 }}>
          Branch: {user.branch}
        </Typography>
        <Typography variant="body2">Year: {user.year}</Typography>
        <Typography variant="body2">Skills: {user.skills.join(", ")}</Typography>

        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={() => {
            if (editMode) {
              updateProfile();
            } else {
              setEditMode(true);
            }
          }}
        >
          {editMode ? "Save Profile" : "Edit Profile"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default Profile;
import React, { useContext, useEffect, useState } from "react";
import { store } from "../App";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Box,
  Typography,
  Paper,
  Container,
  CircularProgress,
  Button,
  Avatar,
} from "@mui/material";
import AnilImage from "../assets/image Anil1.jpg";

const Myprofile = () => {
  const [token, setToken] = useContext(store);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:3000/myprofile", {
          headers: {
            "x-token": token,
          },
        });
        setProfile(res.data);
      } catch (error) {
        console.error("Error fetching profile:", error);
        setError("Session expired. Please login again.");
        setTimeout(() => navigate("/login"), 2000);
      }
    };

    fetchProfile();
  }, [token, navigate]);

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!profile) {
    return (
      <Box display="flex" justifyContent="center" mt={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
          <Avatar
            src={AnilImage}
            alt="Anil Lingam"
            sx={{ width: 120, height: 120, borderRadius: "50%", mb: 2 }}
          />
          <Typography variant="h5" gutterBottom>
            Hi, I'm Anil Lingam
          </Typography>
          <Typography variant="body1" align="center" sx={{ mb: 2 }}>
            I'm a passionate React developer and a fresher who has done some
            real-time projects. I'm eager to join a development team and build
            modern, scalable applications using the MERN stack.
          </Typography>
        </Box>
        {error && (
          <Typography color="error" variant="body2" mb={2}>
            {error}
          </Typography>
        )}
        <Box>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Username:</strong> {profile.username || "N/A"}
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            <strong>Email:</strong> {profile.email || "N/A"}
          </Typography>
          <Button variant="outlined" color="error" onClick={handleLogout}>
            Logout
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Myprofile;

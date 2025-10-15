import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Typography,
  Paper,
  Avatar,
  Tabs,
  Tab,
  Divider,
  Grid,
  TextField,
  Button
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import { getProfile, updateProfile } from "../services/api";

// ...keep the imports as-is

const Profile = ({ token }) => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    team: "",
    age: "",
    playerRole: "",
    runs: "",
    matches: "",
    wickets: "",
    strikeRate: "",
    achievements: [],
    avatar: "",
  });
  const [editingLeft, setEditingLeft] = useState(false); // Left panel editing
  const [tab, setTab] = useState(0);
  const [editingTab, setEditingTab] = useState(false); // Right panel tab editing
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getProfile(token, userId);
        if (res?.data) {
          setProfile(res.data);
          setAvatarPreview(res.data.avatar || "/default-avatar.png");
        }
      } catch (err) {
        console.error("Error loading profile:", err);
      }
    };
    if (token && userId) fetchProfile();
  }, [token, userId]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  


  const handleAchievementsChange = (index, value) => {
    const updatedAchievements = [...profile.achievements];
    updatedAchievements[index] = value;
    setProfile({ ...profile, achievements: updatedAchievements });
  };

  const addAchievement = () => {
    setProfile({ ...profile, achievements: [...profile.achievements, ""] });
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        streamRef.current = stream;
        setCameraActive(true);
      }
    } catch (err) {
      console.error("Camera error:", err);
      alert("Unable to access camera: " + err.message);
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      const file = new File([blob], "camera-photo.jpg", { type: "image/jpeg" });
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }, "image/jpeg");

    stopCamera();
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }
    setCameraActive(false);
  };

  // General save function (used by both panels)
  const handleSave = async () => {
    try {
      const formData = new FormData();
      if (avatarFile) formData.append("avatar", avatarFile);
      Object.keys(profile).forEach((key) => {
        if (key === "achievements") {
          formData.append(key, JSON.stringify(profile[key]));
        } else {
          formData.append(key, profile[key]);
        }
      });

      await updateProfile(token, userId, formData);
      alert("Profile updated successfully!");
      setEditingLeft(false);
      setEditingTab(false);
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("Failed to save changes.");
    }
  };

 

  return (
    <Box sx={{ backgroundColor: "#f2f4f8", minHeight: "100vh" }}>
      {/* Banner */}
      <Box
        sx={{
          height: 200,
          background: "linear-gradient(135deg, #ff6a00, #ee0979)",
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
          fontWeight: 700,
          fontSize: "1.8rem",
          boxShadow: "0px 5px 15px rgba(0,0,0,0.3)",
        }}
      >
        Player Profile
      </Box>

      {/* Main Layout */}
      <Grid container spacing={3} sx={{ p: 3, mt: -12 }}>
        {/* Left Profile Card */}
        <Grid item xs={12} md={3}>
          <Paper
            elevation={6}
            sx={{
              borderRadius: 4,
              overflow: "hidden",
              p: 3,
              textAlign: "center",
              transition: "all 0.3s ease",
              "&:hover": { boxShadow: "0px 8px 20px rgba(0,0,0,0.2)" },
            }}
          >
            {/* Avatar */}
            <Avatar
              src={avatarPreview || profile.avatar || "/default-avatar.png"}
              alt={profile.name}
              sx={{
                width: 130,
                height: 130,
                mx: "auto",
                mb: 2,
                border: "4px solid #ff6a00",
                transition: "transform 0.3s",
                "&:hover": { transform: "scale(1.05)" },
              }}
            />

            {/* Upload & Camera Buttons */}
            <Box display="flex" flexDirection="column" alignItems="center" mb={2}>
              <Button
                variant="outlined"
                component="label"
                startIcon={<UploadFileIcon />}
                sx={{ mb: 1, color: "#ff6a00", borderColor: "#ff6a00" }}
              >
                Upload Photo
                <input hidden accept="image/*" type="file" onChange={handleAvatarChange} />
              </Button>
              <Button
                variant="outlined"
                startIcon={<CameraAltIcon />}
                onClick={startCamera}
                sx={{ color: "#ee0979", borderColor: "#ee0979" }}
              >
                Take Photo
              </Button>
            </Box>

           

            {/* Camera Preview */}
            <Box mt={2} textAlign="center">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                style={{
                  width: "100%",
                  maxHeight: "280px",
                  borderRadius: "8px",
                  border: "2px solid #ff6a00",
                  display: cameraActive ? "block" : "none",
                  transform: "scaleX(-1)"
                }}
              />
              {cameraActive && (
                <Box mt={1} display="flex" justifyContent="center" gap={1}>
                  <Button variant="contained" onClick={capturePhoto} sx={{ background: "#ff6a00" }}>
                    Capture
                  </Button>
                  <Button variant="outlined" color="error" onClick={stopCamera}>
                    Cancel
                  </Button>
                </Box>
              )}
              <canvas ref={canvasRef} style={{ display: "none" }} />
            </Box>

            {/* Name */}
            {editingLeft ? (
              <TextField
                name="name"
                value={profile.name}
                onChange={handleChange}
                fullWidth
                label="Player Name"
                sx={{ mt: 2 }}
              />
            ) : (
              <Typography variant="h6" sx={{ fontWeight: 700, mt: 2 }}>
                {profile.name || "Player Name"}
              </Typography>
            )}
            <Typography variant="body2" color="green" sx={{ mb: 2, fontWeight: 600 }}>
              Active
            </Typography>

            <Divider sx={{ mb: 2 }} />

            {/* Personal Information */}
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
              Personal Information
            </Typography>

            {editingLeft ? (
              <>
                <TextField name="email" value={profile.email} onChange={handleChange} fullWidth label="Email" size="small" sx={{ mb: 1 }} />
                <TextField name="team" value={profile.team} onChange={handleChange} fullWidth label="Team" size="small" sx={{ mb: 1 }} />
                <TextField name="age" value={profile.age} onChange={handleChange} fullWidth label="Age" size="small" sx={{ mb: 1 }} />
                <TextField name="playerRole" value={profile.playerRole} onChange={handleChange} fullWidth label="Role" size="small" sx={{ mb: 1 }} />
              </>
            ) : (
              
              <>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Email:</strong> {profile.email}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Team:</strong> {profile.team}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Age:</strong> {profile.age}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Role:</strong> {profile.playerRole}
                </Typography>
              </>
            )}

            <Divider sx={{ my: 2 }} />
            {editingLeft ? (
              <Button
                variant="contained"
                startIcon={<SaveIcon />}
                onClick={handleSave}
                sx={{
                  background: "linear-gradient(45deg, #ff6a00, #ee0979)",
                  "&:hover": { background: "linear-gradient(45deg, #ee0979, #ff6a00)" },
                  fontWeight: 600,
                }}
              >
                Save
              </Button>
            ) : (
              <Button
                variant="outlined"
                startIcon={<EditIcon />}
                onClick={() => setEditingLeft(true)}
                sx={{ borderColor: "#ff6a00", color: "#ff6a00", fontWeight: 600 }}
              >
                Edit
              </Button>
            )}
          </Paper>
        </Grid>

        {/* Right Info Section */}
        <Grid item xs={12} md={9}>
          <Paper
            elevation={6}
            sx={{
              borderRadius: 4,
              p: 2,
              transition: "all 0.3s ease",
              "&:hover": { boxShadow: "0px 8px 20px rgba(0,0,0,0.2)" },
            }}
          >
            <Tabs
              value={tab}
              onChange={(e, newVal) => setTab(newVal)}
              textColor="primary"
              indicatorColor="primary"
              sx={{ mb: 2 }}
            >
              <Tab label="Player Stats" />
              <Tab label="Achievements" />
              <Tab label="Account Settings" />
            </Tabs>

            <Divider sx={{ mb: 2 }} />

            {/* Player Stats */}
            {tab === 0 && (
              <Box>
                <Typography variant="h6" gutterBottom>
                  Player Statistics
                </Typography>
                {editingTab ? (
                  
                  <>
                    <TextField name="runs" label="Runs" value={profile.runs} onChange={handleChange} size="small" sx={{ mb: 1 }} fullWidth />
                    <TextField name="matches" label="Matches" value={profile.matches} onChange={handleChange} size="small" sx={{ mb: 1 }} fullWidth />
                    <TextField name="wickets" label="Wickets" value={profile.wickets} onChange={handleChange} size="small" sx={{ mb: 1 }} fullWidth />
                    <TextField name="strikeRate" label="Strike Rate" value={profile.strikeRate} onChange={handleChange} size="small" sx={{ mb: 1 }} fullWidth />
                    <Button variant="contained" onClick={handleSave} sx={{ mt: 1 }}>
                      Save
                    </Button>
                  </>
                ) : (
                  <>
                    <Typography variant="body2">Runs: {profile.runs}</Typography>
                    <Typography variant="body2">Matches: {profile.matches || 0}</Typography>
                    <Typography variant="body2">Wickets: {profile.wickets || 0}</Typography>
                    <Typography variant="body2">Strike Rate: {profile.strikeRate || 0}</Typography>
                    <Button variant="outlined" onClick={() => setEditingTab(true)} sx={{ mt: 1 }}>
                      Edit
                    </Button>
                  </>
                )}
              </Box>
            )}

            {/* Achievements */}
            {tab === 1 && (
              <Box>
                <Typography variant="h6" gutterBottom>
                  Achievements
                </Typography>
                {editingTab ? (
                  <>
                    {profile.achievements.map((a, i) => (
                      <TextField
                        key={i}
                        value={a}
                        onChange={(e) => handleAchievementsChange(i, e.target.value)}
                        size="small"
                        fullWidth
                        sx={{ mb: 1 }}
                        label={`Achievement ${i + 1}`}
                      />
                    ))}
                    <Button onClick={addAchievement} sx={{ mt: 1 }}>
                      + Add Achievement
                    </Button>
                    <Button variant="contained" onClick={handleSave} sx={{ mt: 1, ml: 1 }}>
                      Save
                    </Button>
                  </>
                ) : (
                 
                  <>
                    {profile.achievements?.length ? (
                      profile.achievements.map((a, i) => (
                        <Typography key={i} variant="body2" sx={{ mb: 0.5 }}>
                          • {a}
                        </Typography>
                      ))
                    ) : (
                      <Typography variant="body2">No achievements listed.</Typography>
                    )}
                    <Button variant="outlined" onClick={() => setEditingTab(true)} sx={{ mt: 1 }}>
                      Edit
                    </Button>
                  </>
                )}
              </Box>
            )}

            {/* Account Settings */}
            {tab === 2 && (
              <Box>
                <Typography variant="h6" gutterBottom>
                  Account Settings
                </Typography>
                {editingTab ? (
                  <>
                    <TextField name="email" value={profile.email} onChange={handleChange} fullWidth label="Email" size="small" sx={{ mb: 1 }} />
                    <TextField name="team" value={profile.team} onChange={handleChange} fullWidth label="Team" size="small" sx={{ mb: 1 }} />
                    <TextField name="age" value={profile.age} onChange={handleChange} fullWidth label="Age" size="small" sx={{ mb: 1 }} />
                    <Button variant="contained" onClick={handleSave} sx={{ mt: 1 }}>
                      Save
                    </Button>
                  </>
                ) : (
                  <>
                    <Typography variant="body2" color="text.secondary">
                      Manage your profile and privacy preferences.
                    </Typography>
                    <Button variant="outlined" onClick={() => setEditingTab(true)} sx={{ mt: 1 }}>
                      Edit
                    </Button>
                  </>
                )}
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;

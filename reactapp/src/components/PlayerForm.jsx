import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Alert,
  Grid,
  Grow,
  Avatar,
  CircularProgress,
  MenuItem,
} from "@mui/material";
import { styled } from "@mui/material/styles";

// 💠 Styled Components
const GradientCard = styled(Card)(({ theme }) => ({
  maxWidth: 500,
  borderRadius: 20,
  padding: theme.spacing(4),
  background: "rgba(255, 255, 255, 0.15)",
  color: "#fff",
  boxShadow: "0px 8px 20px rgba(0,0,0,0.4)",
  backdropFilter: "blur(10px)",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: "0px 12px 24px rgba(0,0,0,0.5)",
  },
}));

const GradientButton = styled(Button)(({ theme }) => ({
  background: "linear-gradient(45deg, #007bff, #00f2fe)",
  borderRadius: 10,
  padding: theme.spacing(1.5),
  fontWeight: "bold",
  fontSize: "16px",
  color: "#fff",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
  transition: "all 0.3s ease",
  "&:hover": {
    opacity: 0.9,
    transform: "translateY(-2px)",
  },
}));

// 🏏 Local Player Images (You can add more here)
const playerImages = {
  "virat kohli": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Virat_Kohli_portrait.jpg",
  "rohit sharma": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Rohit_Sharma_portrait.jpg",
  "ms dhoni": "https://upload.wikimedia.org/wikipedia/commons/1/16/MS_Dhoni_portrait.jpg",
  "hardik pandya": "https://upload.wikimedia.org/wikipedia/commons/d/d1/Hardik_Pandya_portrait.jpg",
  "kl rahul": "https://upload.wikimedia.org/wikipedia/commons/8/84/KL_Rahul_portrait.jpg",
  "rishabh pant": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Rishabh_Pant_portrait.jpg",
  "suryakumar yadav": "https://upload.wikimedia.org/wikipedia/commons/0/05/Suryakumar_Yadav_portrait.jpg",
  "jasprit bumrah": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Jasprit_Bumrah_portrait.jpg",
  "ravindra jadeja": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Ravindra_Jadeja_portrait.jpg",
  "shubman gill": "https://upload.wikimedia.org/wikipedia/commons/2/2b/Shubman_Gill_portrait.jpg",
};

const PlayerForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    playerName: "",
    team: "",
    role: "",
    age: "",
    runs: "",
    photo: "",
  });

  

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [playerImage, setPlayerImage] = useState(null);
  const [loadingImage, setLoadingImage] = useState(false);

  useEffect(() => {
    setShowForm(true);
  }, []);

  // 🖼️ Auto-load player photo based on name (no API)
  useEffect(() => {
    const playerName = formData.playerName.trim().toLowerCase();
    if (playerName.length < 3) {
      setPlayerImage(null);
      return;
    }

    setLoadingImage(true);
    setTimeout(() => {
      const matchedImage = playerImages[playerName];
      if (matchedImage) {
        setPlayerImage(matchedImage);
        setFormData((prev) => ({ ...prev, photo: matchedImage }));
      } else {
        setPlayerImage(null);
        setFormData((prev) => ({ ...prev, photo: "" }));
      }
      setLoadingImage(false);
    }, 400);
  }, [formData.playerName]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsError(false);

    try {
      const response = await axios.post(
        "http://localhost:8081/api/players/addPlayer",
        formData,
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      setMessage(`✅ Player "${response.data.playerName}" added successfully!`);
      if (onAdd) onAdd();
      setFormData({
        playerName: "",
        team: "",
        role: "",
        age: "",
        runs: "",
        photo: "",
      });
      setPlayerImage(null);
    } catch (error) {
      console.error("Error adding player:", error.response || error.message);
      setMessage("❌ Error adding player! Please try again.");
      setIsError(true);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://wallpapers.com/images/featured/ipl-2021-ix7zwgff29ylomuf.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      
      <Grow in={showForm} timeout={800}>
        <GradientCard>
          <CardContent>
            <Typography
              variant="h4"
              align="center"
              gutterBottom
              sx={{ fontWeight: "bold", mb: 3, color: "skyblue" }}
            >
              Add New Player
            </Typography>

            {loadingImage ? (
              <Box display="flex" justifyContent="center" mb={2}>
                <CircularProgress color="inherit" size={40} />
              </Box>
            ) : playerImage ? (
              <Box display="flex" justifyContent="center" mb={2}>
                <Avatar src={playerImage} sx={{ width: 120, height: 120 }} />
              </Box>
            ) : null}

            <form onSubmit={handleSubmit} noValidate>
              <TextField
                fullWidth
                margin="normal"
                label="Player Name"
                name="playerName"
                value={formData.playerName}
                onChange={handleChange}
                placeholder="Enter player name"
                variant="outlined"
                required
                sx={inputHoverStyles}
              />

              <TextField
                fullWidth
                margin="normal"
                label="Team"
                name="team"
                value={formData.team}
                onChange={handleChange}
                placeholder="e.g., CSK, MI, RCB"
                variant="outlined"
                required
                sx={inputHoverStyles}
              />

              {/* 🏏 Role Dropdown */}
              <TextField
                select
                fullWidth
                margin="normal"
                label="Role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                variant="outlined"
                required
                sx={inputHoverStyles}
              >
                <MenuItem value="Batsman">Batsman</MenuItem>
                <MenuItem value="Bowler">Bowler</MenuItem>
                <MenuItem value="All-rounder">All-rounder</MenuItem>
              </TextField>

              

              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="Age"
                    variant="outlined"
                    required
                    sx={inputHoverStyles}
                  />
                </Grid>

                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Runs"
                    name="runs"
                    value={formData.runs}
                    onChange={handleChange}
                    placeholder="Runs"
                    variant="outlined"
                    required
                    sx={inputHoverStyles}
                  />
                </Grid>
              </Grid>

              <Box sx={{ mt: 4 }}>
                <GradientButton type="submit" fullWidth>
                  Add Player
                </GradientButton>
              </Box>
            </form>

            {message && (
              <Alert
                severity={isError ? "error" : "success"}
                sx={{ mt: 3, borderRadius: 2 }}
              >
                {message}
              </Alert>
            )}
          </CardContent>
        </GradientCard>
      </Grow>
    </Box>
  );
};

const inputHoverStyles = {
  "& .MuiOutlinedInput-root:hover": {
    boxShadow: "0 0 8px rgba(0,123,255,0.5)",
  },
  "& .MuiOutlinedInput-root.Mui-focused": {
    boxShadow: "0 0 10px rgba(0,123,255,0.7)",
  },
};

export default PlayerForm;

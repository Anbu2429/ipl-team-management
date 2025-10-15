import React from "react";
import { AppBar, Toolbar, Typography, Button, Box, IconButton } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import SportsCricketIcon from "@mui/icons-material/SportsCricket";
import { Link, useNavigate } from "react-router-dom";

const Header = ({ role, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate("/login");
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        background: "linear-gradient(90deg, #1e1e1e, #2d2d2d)",
        boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
        backdropFilter: "blur(8px)",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
        {/* Left side: Logo / Brand */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 200 }}>
          <SportsCricketIcon sx={{ fontSize: 30, color: "#ffcc00" }} />
          <div className="digital-board-container">
            <Typography
              variant="h6"
              component={Link}
              to="/"
              className="digital-board"
              sx={{
                color: "#ffcc00",
                textDecoration: "none",
                fontWeight: "bold",
                letterSpacing: "0.5px",
                fontFamily: "monospace",
                "&:hover": { color: "#fff" },
              }}
            >
              IPL TEAM MANAGEMENT
            </Typography>
          </div>
        </Box>

        {/* Right side: Navigation Links */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
          <NavButton to="/">Home</NavButton>
          <NavButton to="/profile">Profile</NavButton>
          {role === "Admin" && <NavButton to="/player-form">Player Form</NavButton>}
          <NavButton to="/player-list">Player List</NavButton>
          <NavButton to="/team">Team</NavButton>
          <NavButton to="/matches">Matches</NavButton>
          <NavButton to="/venues">Venues</NavButton>
          <NavButton to="/notifications">Notifications</NavButton>

          {/* Logout */}
          <IconButton
            onClick={handleLogout}
            sx={{ color: "#fff", "&:hover": { color: "#ff4d4d" } }}
            title="Logout"
          >
            <LogoutIcon />
          </IconButton>
        </Box>
      </Toolbar>

      {/* Digital board animation styles */}
      <style>
        {`
          .digital-board-container {
            overflow: hidden;
            width: 240px;
            height: 32px;
            position: relative;
          }
          .digital-board {
            display: inline-block;
            white-space: nowrap;
            animation: digital-move 6s linear infinite;
          }
          @keyframes digital-move {
            0% {
              transform: translateX(100%);
            }
            10% {
              transform: translateX(0%);
            }
            90% {
              transform: translateX(0%);
            }
            100% {
              transform: translateX(-100%);
            }
          }
        `}
      </style>
    </AppBar>
  );
};

const NavButton = ({ to, children }) => (
  <Button
    component={Link}
    to={to}
    sx={{
      color: "#fff",
      fontWeight: 500,
      textTransform: "none",
      "&:hover": {
        color: "#ffcc00",
        backgroundColor: "transparent",
      },
    }}
  >
    {children}
  </Button>
);

export default Header;
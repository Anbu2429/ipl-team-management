import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import PlayerForm from "./components/PlayerForm";
import PlayerList from "./components/PlayerList";
import Login from "./components/Login";
import Signup from "./components/Signup";
import AdminDashboard from "./components/AdminDashboard";
import Profile from "./components/Profile";
import TeamPage from "./components/TeamPage";
import Match from "./components/Match";
import Venue from "./components/Venue";
import Notification from "./components/Notification";

const LOGIN_TIMEOUT = 2 * 60 * 60 * 1000; // 2 hours

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState("");
  const [token, setToken] = useState("");

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");
    const loginTime = localStorage.getItem("loginTime");

    if (storedToken && storedRole && loginTime) {
      const now = new Date().getTime();
      if (now - parseInt(loginTime, 10) < LOGIN_TIMEOUT) {
        setIsAuthenticated(true);
        setRole(storedRole);
        setToken(storedToken);
      } else {
        handleLogout();
      }
    }
  }, []);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setRole("");
    setToken("");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("loginTime");
  };
  
    return (
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={
            <Login
              onLogin={(userToken, userRole) => {
                setIsAuthenticated(true);
                setRole(userRole);
                setToken(userToken);
                localStorage.setItem("token", userToken);
                localStorage.setItem("role", userRole);
                localStorage.setItem("loginTime", new Date().getTime().toString());
              }}
            />
          }
        />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        {isAuthenticated && (
          <>
            {role === "Admin" && (
              <Route
                path="/admin/dashboard"
                element={
                  <>
                    <Header role={role} token={token} onLogout={handleLogout} />
                    <AdminDashboard token={token} />
                  </>
                }
              />
            )}

            <Route
              path="/"
              element={
                <>
                  <Header role={role} token={token} onLogout={handleLogout} />
                  <Home />
                </>
              }
            />

            <Route
              path="/player-form"
              element={
                role === "Admin" ? (
                  <>
                    <Header role={role} token={token} onLogout={handleLogout} />
                    <div className="container mt-4">
                      <PlayerForm token={token} />
                    </div>
                  </>
                ) : (
                  <Navigate to="/player-list" replace />
                )
              }
            />

            <Route
              path="/player-list"
              element={
                <>
                  <Header role={role} token={token} onLogout={handleLogout} />
                  <div className="container mt-4">
                    <PlayerList token={token} role={role} />
                  </div>
                </>
              }
            />

            <Route
              path="/team"
              element={
                <>
                  <Header role={role} token={token} onLogout={handleLogout} />
                  <div className="container mt-4">
                    <TeamPage token={token} role={role} />
                  </div>
                </>
              }
            />

            <Route
              path="/profile"
              element={
                <>
                  <Header role={role} token={token} onLogout={handleLogout} />
                  <div className="container mt-4">
                    <Profile token={token} role={role} />
                  </div>
                </>
              }
            />

            {/* Match & Venue Management */}
            <Route
              path="/matches"
              element={
                <>
                  <Header role={role} token={token} onLogout={handleLogout} />
                  <div className="container mt-4">
                    <Match token={token} role={role} />
                  </div>
                </>
              }
            />

            <Route
              path="/venues"
              element={
                <>
                  <Header role={role} token={token} onLogout={handleLogout} />
                  <div className="container mt-4">
                    <Venue token={token} role={role} />
                  </div>
                </>
              }
            />

            <Route
              path="/notifications"
              element={
                <>
                  <Header role={role} token={token} onLogout={handleLogout} />
                  <div className="container mt-4">
                    <Notification token={token} role={role}/>
                  </div>
                </>
              }
            />
          </>
        )}

        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />} />
      </Routes>
    );
  };

  export default App;

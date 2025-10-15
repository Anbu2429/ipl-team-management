import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "./Header";
import PlayerForm from "./PlayerForm";
import PlayerList from "./PlayerList";
import axios from "axios";

const AdminDashboard = () => {
  const [refreshList, setRefreshList] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const token = location.state?.token;

  // Redirect to login if no token
  useEffect(() => {
    if (!token) {
      navigate("/admin-login");
    }
  }, [token, navigate]);

  // Verify admin session
  useEffect(() => {
    if (!token) return;

    const fetchAdminInfo = async () => {
      try {
        await axios.get(
          "http://localhost:8081/api/admin/session",
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch (err) {
        console.error("Session invalid:", err);
        navigate("/admin-login");
      }
    };

    fetchAdminInfo();
  }, [token, navigate]);

  // Trigger refresh of PlayerList
  const handlePlayerAdded = () => {
    setRefreshList(prev => !prev);
  };

  return (
    <div>
      <Header role="Admin" token={token} />
      <div className="container my-4">
        <h2 className="mb-4 text-center">Admin Dashboard</h2>
        <PlayerForm onAdd={handlePlayerAdded} token={token} />
        <hr />
        <PlayerList refresh={refreshList} token={token} />
      </div>
    </div>
  );
};

export default AdminDashboard;

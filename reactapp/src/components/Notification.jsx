import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Alert,
  CircularProgress,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RefreshIcon from "@mui/icons-material/Refresh";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";

import {
  getNotifications,
  createNotification,
  markNotificationRead,
  deleteNotification,
} from "../services/api";

const Notification = ({ role }) => {
  const [notifications, setNotifications] = useState([]);
  const [formVisible, setFormVisible] = useState(false);
  const [editingNotification, setEditingNotification] = useState(null);
  const [formData, setFormData] = useState({ message: "", type: "Info" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const canManage = role?.toLowerCase() === "admin";

  const fetchNotifications = async () => {
    setLoading(true);
    setMessage("");
    try {
      const response = await getNotifications();
      if (response?.data) {
        setNotifications(response.data);
      } else {
        setMessage("⚠️ No notifications found.");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setMessage("❌ Failed to fetch notifications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.message.trim()) {
      setMessage("⚠️ Message cannot be empty");
      return;
    }
    setLoading(true);
    try {
      if (editingNotification) {
        const updated = {
          ...editingNotification,
          message: formData.message,
          type: formData.type,
        };
        await createNotification(updated);
        setMessage("✅ Notification updated successfully");
      } else {
        await createNotification({
          message: formData.message,
          type: formData.type,
        });
        setMessage("✅ Notification created successfully");
      }
      await fetchNotifications();
      setFormData({ message: "", type: "Info" });
      setEditingNotification(null);
      setFormVisible(false);
    } catch (error) {
      console.error("Save error:", error);
      setMessage("❌ Failed to save notification");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!canManage) {
      setMessage("❌ You don't have permission to delete notifications");
      return;
    }
    if (!window.confirm("Are you sure you want to delete this notification?")) return;

    setLoading(true);
    try {
      await deleteNotification(id);
      setMessage("✅ Notification deleted successfully");
      await fetchNotifications();
    } catch (error) {
      console.error("Delete error:", error);
      setMessage("❌ Failed to delete notification");
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await markNotificationRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
    } catch (error) {
      console.error("Mark as read error:", error);
      setMessage("⚠️ Failed to mark as read");
    }
  };

  const handleEdit = (notif) => {
    setEditingNotification(notif);
    setFormData({ message: notif.message, type: notif.type });
    setFormVisible(true);
  };

  const filteredNotifications = notifications.filter((n) =>
    n.message?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ p: 4 }}>
      <Typography
        variant="h4"
        gutterBottom
        sx={{
          display: "flex",
          alignItems: "center",
          fontWeight: "bold",
          color: "#1976d2",
          mb: 3,
        }}
      >
        <NotificationsActiveIcon sx={{ mr: 1 }} /> Notification Management
      </Typography>

      {/* Search & Refresh */}
      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <TextField
          fullWidth
          variant="outlined"
          label="Search notifications..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Tooltip title="Refresh">
          <IconButton color="primary" onClick={fetchNotifications}>
            <RefreshIcon />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Create Notification Button */}
      {canManage && !formVisible && (
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{ mb: 3, borderRadius: 2, textTransform: "none" }}
          onClick={() => setFormVisible(true)}
        >
          Create Notification
        </Button>
      )}

      {/* Form Dialog */}
      <Dialog open={formVisible} onClose={() => setFormVisible(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: "bold", color: "#1565c0" }}>
          {editingNotification ? "Edit Notification" : "Add New Notification"}
        </DialogTitle>
        <DialogContent dividers>
          <TextField
            fullWidth
            label="Message"
            multiline
            rows={3}
            variant="outlined"
            sx={{ mb: 2 }}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          />
          <FormControl fullWidth>
            <InputLabel>Type</InputLabel>
            <Select
              value={formData.type}
              label="Type"
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            >
              <MenuItem value="Info">Info</MenuItem>
              <MenuItem value="Alert">Alert</MenuItem>
              <MenuItem value="Reminder">Reminder</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setFormVisible(false)} color="inherit">
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Saving..." : editingNotification ? "Update" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Status Message */}
      {message && (
        <Alert
          severity={message.includes("❌") ? "error" : "success"}
          sx={{ mb: 3, borderRadius: 2 }}
        >
          {message}
        </Alert>
      )}

      {/* Notification Cards */}
      {loading ? (
        <Box sx={{ textAlign: "center", mt: 5 }}>
          <CircularProgress />
        </Box>
      ) : filteredNotifications.length === 0 ? (
        <Alert severity="warning">No notifications found</Alert>
      ) : (
        <Grid container spacing={3}>
          {filteredNotifications.map((notif) => (
            <Grid item xs={12} sm={6} md={4} key={notif.id}>
              <Card
                sx={{
                  p: 2,
                  borderLeft: `5px solid ${
                    notif.type === "Alert"
                      ? "#d32f2f"
                      : notif.type === "Reminder"
                      ? "#f9a825"
                      : "#0288d1"
                  }`,
                  backgroundColor: notif.read ? "#f9f9f9" : "#ffffff",
                  transition: "all 0.3s",
                  "&:hover": { boxShadow: 6, transform: "scale(1.02)" },
                }}
              >
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {notif.message}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    gutterBottom
                  >
                    Type: {notif.type}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {new Date(notif.timestamp).toLocaleString()}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mt: 2,
                    }}
                  >
                    <Button
                      variant={notif.read ? "contained" : "outlined"}
                      color="success"
                      size="small"
                      startIcon={<CheckCircleIcon />}
                      onClick={() => handleMarkAsRead(notif.id)}
                      disabled={notif.read}
                    >
                      {notif.read ? "Read" : "Mark as Read"}
                    </Button>

                    {canManage && (
                      <Box>
                        <Tooltip title="Edit">
                          <IconButton
                            color="primary"
                            onClick={() => handleEdit(notif)}
                          >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            color="error"
                            onClick={() => handleDelete(notif.id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default Notification;

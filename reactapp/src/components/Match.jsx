import React, { useState, useEffect, useCallback } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  MenuItem,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";

const API_BASE_URL =
  "http://localhost:8081/api";

// Local Storage keys
const STORAGE_KEYS = {
  MATCHES: 'matches_data',
  VENUES: 'venues_data',
  LAST_SYNC: 'matches_last_sync'
};

const Match = ({ token, role }) => {
  const [matches, setMatches] = useState([]);
  const [venues, setVenues] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingMatch, setEditingMatch] = useState(null);
  const [formData, setFormData] = useState({
    team1: "",
    team2: "",
    venueId: "",
    matchDateTime: "",
    status: "Scheduled",
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [loading, setLoading] = useState(true);
  const [usingLocalStorage, setUsingLocalStorage] = useState(false);

  // Local Storage utilities
  const saveToLocalStorage = (key, data) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      console.log(`💾 Saved to localStorage (${key}):`, data);
    } catch (error) {
      console.error(`❌ Error saving to localStorage (${key}):`, error);
    }
  };

  const loadFromLocalStorage = (key, defaultValue = []) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`❌ Error loading from localStorage (${key}):`, error);
      return defaultValue;
    }
  };

  const generateId = () => {
    return `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  // Enhanced fetch with localStorage fallback
  const fetchMatches = useCallback(async () => {
    setLoading(true);
    try {
      console.log("🔍 Fetching matches from API...");
      const res = await axios.get(`${API_BASE_URL}/matches/allMatches`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });
      
      console.log("📊 API Response:", res);
      
      let matchesData = [];
      
      // Handle different response formats
      if (Array.isArray(res.data)) {
        matchesData = res.data;
        console.log("✅ Using direct array from API");
      } else if (res.data && Array.isArray(res.data.data)) {
        matchesData = res.data.data;
        console.log("✅ Using response.data.data from API");
      } else if (res.data && typeof res.data === 'object') {
        // Single object or other structure
        matchesData = [res.data];
        console.log("✅ Wrapped single object from API");
      } else {
        console.warn("❌ Unknown API response format, using localStorage");
        throw new Error("Invalid API response format");
      }

      console.log("🎯 Matches from API:", matchesData);
      
      // Save to localStorage
      saveToLocalStorage(STORAGE_KEYS.MATCHES, matchesData);
      saveToLocalStorage(STORAGE_KEYS.LAST_SYNC, new Date().toISOString());
      
      setMatches(matchesData);
      setUsingLocalStorage(false);
      
    } catch (err) {
      console.error("❌ API fetch failed, using localStorage:", err);
      
      // Fallback to localStorage
      const localMatches = loadFromLocalStorage(STORAGE_KEYS.MATCHES, []);
      console.log("📁 Matches from localStorage:", localMatches);
      
      setMatches(localMatches);
      setUsingLocalStorage(true);
      
      if (localMatches.length === 0) {
        setSnackbar({
          open: true,
          message: "❌ Failed to load matches and no local data found",
          severity: "error",
        });
      } else {
        setSnackbar({
          open: true,
          message: "⚠️ Using locally stored matches (offline mode)",
          severity: "warning",
        });
      }
    } finally {
      setLoading(false);
    }
  }, [token]);

  // Fetch venues with localStorage fallback
  const fetchVenues = useCallback(async () => {
    try {
      console.log("🔍 Fetching venues from API...");
      const res = await axios.get(`${API_BASE_URL}/venues/allVenues`, {
        withCredentials: true,
      });
      
      console.log("🏟️ Venues from API:", res.data);
      
      let venuesData = [];
      if (Array.isArray(res.data)) {
        venuesData = res.data;
      } else if (res.data && Array.isArray(res.data.data)) {
        venuesData = res.data.data;
      } else {
        console.warn("❌ Unknown venues format from API");
        throw new Error("Invalid venues response");
      }
      
      // Save to localStorage
      saveToLocalStorage(STORAGE_KEYS.VENUES, venuesData);
      setVenues(venuesData);
      
    } catch (err) {
      console.error("❌ API venues fetch failed, using localStorage:", err);
      
      // Fallback to localStorage
      const localVenues = loadFromLocalStorage(STORAGE_KEYS.VENUES, []);
      console.log("📁 Venues from localStorage:", localVenues);
      setVenues(localVenues);
    }
  }, []);

  useEffect(() => {
    fetchMatches();
    fetchVenues();
  }, [fetchMatches, fetchVenues]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleOpenDialog = (match = null) => {
    if (match) {
      console.log("✏️ Editing match:", match);
      setEditingMatch(match);
      
      // Handle different possible date field names
      const dateTimeField = match.matchDateTime || match.dateTime || match.date;
      const formattedDateTime = dateTimeField 
        ? new Date(dateTimeField).toISOString().slice(0, 16)
        : "";
      
      setFormData({
        team1: match.team1 || "",
        team2: match.team2 || "",
        venueId: match.venue?.id || match.venueId || "",
        matchDateTime: formattedDateTime,
        status: match.status || "Scheduled",
      });
    } else {
      setEditingMatch(null);
      setFormData({
        team1: "",
        team2: "",
        venueId: "",
        matchDateTime: "",
        status: "Scheduled",
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => setOpenDialog(false);

  // Enhanced submit with localStorage support
  const handleSubmit = async () => {
    if (!formData.team1 || !formData.team2 || !formData.venueId || !formData.matchDateTime) {
      setSnackbar({
        open: true,
        message: "⚠️ Please fill all fields",
        severity: "warning",
      });
      return;
    }

    const selectedVenue = venues.find(v => v.id === formData.venueId);
    const venueData = selectedVenue ? {
      id: selectedVenue.id,
      name: selectedVenue.name,
      location: selectedVenue.location,
      capacity: selectedVenue.capacity
    } : { id: formData.venueId };

    const basePayload = {
      team1: formData.team1,
      team2: formData.team2,
      matchDateTime: formData.matchDateTime,
      status: formData.status,
      venue: venueData,
      venueId: formData.venueId
    };

    try {
      let result;
      
      if (editingMatch) {
        // Update match
        if (!usingLocalStorage && !editingMatch.id.startsWith('local_')) {
          // Try API update
          console.log("🔄 Updating match via API:", editingMatch.id);
          const res = await axios.put(`${API_BASE_URL}/matches/${editingMatch.id}`, basePayload, {
            headers: { 
              Authorization: `Bearer ${token}`, 
              "Content-Type": "application/json" 
            },
            withCredentials: true,
          });
          result = res.data;
        } else {
          // Local update
          result = {
            ...editingMatch,
            ...basePayload,
            venue: venueData
          };
        }
        
        setMatches((prev) =>
          prev.map((m) => (m.id === editingMatch.id ? result : m))
        );
        
        setSnackbar({ 
          open: true, 
          message: `✅ Match updated ${usingLocalStorage ? '(offline)' : ''}`, 
          severity: "success" 
        });
        
      } else {
        // Create new match
        if (!usingLocalStorage) {
          // Try API create
          console.log("🆕 Creating match via API");
          const res = await axios.post(`${API_BASE_URL}/matches/addMatch`, basePayload, {
            headers: { 
              Authorization: `Bearer ${token}`, 
              "Content-Type": "application/json" 
            },
            withCredentials: true,
          });
          result = res.data;
        } else {
          // Local create
          result = {
            id: generateId(),
            ...basePayload,
            venue: venueData
          };
        }
        
        setMatches((prev) => [...prev, result]);
        
        setSnackbar({ 
          open: true, 
          message: `✅ Match created ${usingLocalStorage ? '(offline)' : ''}`, 
          severity: "success" 
        });
      }

      // Always save to localStorage
      const currentMatches = usingLocalStorage ? matches : loadFromLocalStorage(STORAGE_KEYS.MATCHES, []);
      let updatedMatches;
      
      if (editingMatch) {
        updatedMatches = currentMatches.map(m => m.id === editingMatch.id ? result : m);
      } else {
        updatedMatches = [...currentMatches, result];
      }
      
      saveToLocalStorage(STORAGE_KEYS.MATCHES, updatedMatches);
      
      setOpenDialog(false);
      setEditingMatch(null);
      
      // Refresh data
      setTimeout(() => fetchMatches(), 500);
      
    } catch (err) {
      console.error("❌ API operation failed, saving locally:", err);
      
      // Fallback to localStorage only
      let result;
      
      if (editingMatch) {
        result = {
          ...editingMatch,
          ...basePayload,
          venue: venueData
        };
        
        setMatches((prev) =>
          prev.map((m) => (m.id === editingMatch.id ? result : m))
        );
        
        setSnackbar({ 
          open: true, 
          message: "✅ Match updated (offline)", 
          severity: "success" 
        });
      } else {
        result = {
          id: generateId(),
          ...basePayload,
          venue: venueData
        };
        
        setMatches((prev) => [...prev, result]);
        
        setSnackbar({ 
          open: true, 
          message: "✅ Match created (offline)", 
          severity: "success" 
        });
      }
      
      // Save to localStorage
      const currentMatches = loadFromLocalStorage(STORAGE_KEYS.MATCHES, []);
      let updatedMatches;
      
      if (editingMatch) {
        updatedMatches = currentMatches.map(m => m.id === editingMatch.id ? result : m);
      } else {
        updatedMatches = [...currentMatches, result];
      }
      
      saveToLocalStorage(STORAGE_KEYS.MATCHES, updatedMatches);
      setUsingLocalStorage(true);
      
      setOpenDialog(false);
      setEditingMatch(null);
    }
  };

  // Delete with localStorage support
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this match?")) return;
    
    try {
      if (!usingLocalStorage && !id.startsWith('local_')) {
        // Try API delete
        await axios.delete(`${API_BASE_URL}/matches/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });
      }
      
      // Always update local state and storage
      setMatches((prev) => prev.filter((m) => m.id !== id));
      
      const currentMatches = loadFromLocalStorage(STORAGE_KEYS.MATCHES, []);
      const updatedMatches = currentMatches.filter(m => m.id !== id);
      saveToLocalStorage(STORAGE_KEYS.MATCHES, updatedMatches);
      
      setSnackbar({ 
        open: true, 
        message: `🗑️ Match deleted ${usingLocalStorage ? '(offline)' : ''}`, 
        severity: "info" 
      });
      
    } catch (err) {
      console.error("❌ API delete failed, deleting locally:", err);
      
      // Fallback to local delete
      setMatches((prev) => prev.filter((m) => m.id !== id));
      
      const currentMatches = loadFromLocalStorage(STORAGE_KEYS.MATCHES, []);
      const updatedMatches = currentMatches.filter(m => m.id !== id);
      saveToLocalStorage(STORAGE_KEYS.MATCHES, updatedMatches);
      setUsingLocalStorage(true);
      
      setSnackbar({ 
        open: true, 
        message: "🗑️ Match deleted (offline)", 
        severity: "info" 
      });
    }
  };

  const handleCloseSnackbar = () =>
    setSnackbar((prev) => ({ ...prev, open: false }));

  // Enhanced display functions
  const getDisplayData = (match) => {
    if (!match) return { team1: "", team2: "", venue: "", dateTime: "", status: "" };

    const team1 = match.team1 || "Team 1";
    const team2 = match.team2 || "Team 2";
    const venue = match.venue?.name || "Not Assigned";
    
    const dateTime = match.matchDateTime || match.dateTime || match.date;
    const formattedDateTime = dateTime 
      ? (() => {
          try {
            return new Date(dateTime).toLocaleString();
          } catch (err) {
            return "Invalid Date";
          }
        })()
      : "N/A";

    const status = match.status || "Scheduled";

    return { team1, team2, venue, dateTime: formattedDateTime, status };
  };

  // Clear all local data
  const clearLocalData = () => {
    if (window.confirm("Clear all local match data? This cannot be undone.")) {
      localStorage.removeItem(STORAGE_KEYS.MATCHES);
      localStorage.removeItem(STORAGE_KEYS.VENUES);
      localStorage.removeItem(STORAGE_KEYS.LAST_SYNC);
      setMatches([]);
      setVenues([]);
      setSnackbar({
        open: true,
        message: "🧹 All local data cleared",
        severity: "info",
      });
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4">Match Schedule</Typography>
          {usingLocalStorage && (
            <Typography variant="caption" color="warning.main">
              ⚠️ Offline Mode - Using Local Storage
            </Typography>
          )}
        </Box>
        
        <Box display="flex" gap={1}>
          {usingLocalStorage && (
            <Button 
              variant="outlined" 
              color="warning" 
              size="small"
              onClick={clearLocalData}
            >
              Clear Local Data
            </Button>
          )}
          {["Admin", "Manager", "TeamOwner"].includes(role) && (
            <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenDialog()}>
              Add Match
            </Button>
          )}
        </Box>
      </Box>

      {/* Loading State */}
      {loading && (
        <Box display="flex" justifyContent="center" alignItems="center" sx={{ height: 200 }}>
          <CircularProgress />
          <Typography variant="body1" sx={{ ml: 2 }}>
            Loading matches...
          </Typography>
        </Box>
      )}

      {/* Match List */}
      {!loading && (
        <Grid container spacing={3}>
          {matches.length > 0 ? matches.map((match) => {
            const displayData = getDisplayData(match);
            return (
              <Grid item xs={12} md={6} lg={4} key={match.id}>
                <Paper sx={{ p: 3, borderRadius: 2, height: '100%' }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    {displayData.team1} vs {displayData.team2}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Venue:</strong> {displayData.venue}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Date & Time:</strong> {displayData.dateTime}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    <strong>Status:</strong> {displayData.status}
                  </Typography>

                  {match.id.startsWith('local_') && (
                    <Typography variant="caption" color="warning.main" sx={{ display: 'block', mb: 1 }}>
                      📱 Local Match
                    </Typography>
                  )}

                  {["Admin", "Manager", "TeamOwner"].includes(role) && (
                    <Box mt={2} display="flex" gap={1}>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<EditIcon />}
                        onClick={() => handleOpenDialog(match)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        startIcon={<DeleteIcon />}
                        onClick={() => handleDelete(match.id)}
                      >
                        Delete
                      </Button>
                    </Box>
                  )}
                </Paper>
              </Grid>
            );
          }) : (
            <Grid item xs={12}>
              <Paper sx={{ p: 4, textAlign: "center" }}>
                <Typography variant="h6" color="text.secondary">
                  No matches found
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {usingLocalStorage 
                    ? "Add your first match to store locally" 
                    : "Get started by adding your first match"}
                </Typography>
              </Paper>
            </Grid>
          )}
        </Grid>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
        <DialogTitle>
          {editingMatch ? "Edit Match" : "Add Match"}
          {usingLocalStorage && (
            <Typography variant="caption" display="block" color="warning.main">
              ⚠️ Saving locally
            </Typography>
          )}
        </DialogTitle>
        <DialogContent>
          <TextField 
            label="Team 1" 
            name="team1" 
            value={formData.team1} 
            onChange={handleChange} 
            fullWidth 
            margin="dense" 
            required 
          />
          <TextField 
            label="Team 2" 
            name="team2" 
            value={formData.team2} 
            onChange={handleChange} 
            fullWidth 
            margin="dense" 
            required 
          />

          <TextField 
            select 
            label="Venue" 
            name="venueId" 
            value={formData.venueId} 
            onChange={handleChange} 
            fullWidth 
            margin="dense"
            required
          >
            <MenuItem value="">-- Select Venue --</MenuItem>
            {venues.map(v => (
              <MenuItem key={v.id} value={v.id}>
                {v.name} — {v.location} (Capacity: {v.capacity})
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Date & Time"
            type="datetime-local"
            name="matchDateTime"
            value={formData.matchDateTime}
            onChange={handleChange}
            fullWidth
            margin="dense"
            InputLabelProps={{ shrink: true }}
            required
          />

          <TextField 
            select 
            label="Status" 
            name="status" 
            value={formData.status} 
            onChange={handleChange} 
            fullWidth 
            margin="dense"
          >
            {["Scheduled", "Live", "Completed"].map(s => (
              <MenuItem key={s} value={s}>{s}</MenuItem>
            ))}
          </TextField>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            {editingMatch ? "Update" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={handleCloseSnackbar}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Match;
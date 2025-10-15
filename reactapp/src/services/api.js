import axios from "axios";

// ======= LOCAL BACKEND BASE URL =======
const API_BASE_URL = "http://localhost:8081";

// Helper to handle responses
async function wrapResponse(promise) {
  try {
    const res = await promise;
    return { data: res.data };
  } catch (err) {
    console.error("API error:", err.response || err.message);
    return { error: err.response ? err.response.data : err.message };
  }
}

// ======= PLAYER API =======
export function addPlayer(player) {
  return wrapResponse(
    axios.post(`${API_BASE_URL}/api/players/addPlayer`, player)
  );
}

export function getAllPlayers() {
  return wrapResponse(axios.get(`${API_BASE_URL}/api/players/allPlayers`));
}

export function getPlayersByRole(role) {
  return wrapResponse(
    axios.get(`${API_BASE_URL}/api/players/byRole?role=${encodeURIComponent(role)}`)
  );
}

export function getPlayersSortedByTeam() {
  return wrapResponse(
    axios.get(`${API_BASE_URL}/api/players/sortedByTeam`)
  );
}

export function deletePlayer(id) {
  return wrapResponse(
    axios.delete(`${API_BASE_URL}/api/players/${id}`)
  );
}

// ======= AUTH API =======
export async function loginUser(credentials) {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/auth/login`, credentials, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (error) {
    console.error("Login error:", error.response?.data || error.message);
    return { success: false, message: error.response?.data?.message || "Login failed" };
  }
}

export async function signupUser(credentials) {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/auth/signup`, credentials, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (error) {
    console.error("Signup error:", error.response?.data || error.message);
    return { success: false, message: error.response?.data?.message || "Signup failed" };
  }
}

export async function loginAdmin(credentials) {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/admin/login`, credentials, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (error) {
    console.error("Admin login error:", error.response?.data || error.message);
    return { success: false, message: error.response?.data?.message || "Login failed" };
  }
}

// ======= PROFILE API =======
export async function getProfile(token, userId) {
  return wrapResponse(
    axios.get(`${API_BASE_URL}/api/profile/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
  );
}

export async function updateProfile(token, userId, profileData) {
  const isFormData = profileData instanceof FormData;

  return wrapResponse(
    axios.put(`${API_BASE_URL}/api/profile/${userId}`, profileData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": isFormData ? "multipart/form-data" : "application/json",
      },
    })
  );
}

// ======= MATCH API =======
export async function getMatches(token) {
  return wrapResponse(
    axios.get(`${API_BASE_URL}/api/matches/allMatches`, {
      headers: { Authorization: `Bearer ${token}` },
    })
  );
}

export async function createMatch(token, matchData) {
  return wrapResponse(
    axios.post(`${API_BASE_URL}/api/matches/addMatch`, matchData, {
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    })
  );
}

export async function updateMatch(token, matchId, matchData) {
  return wrapResponse(
    axios.put(`${API_BASE_URL}/api/matches/updateMatch/${matchId}`, matchData, {
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    })
  );
}

export async function deleteMatch(token, matchId) {
  return wrapResponse(
    axios.delete(`${API_BASE_URL}/api/matches/deleteMatch/${matchId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
  );
}


// ======= VENUE API =======
export async function getVenues(token) {
  return wrapResponse(
    axios.get(`${API_BASE_URL}/api/venues/allVenues`, {
      headers: { Authorization: `Bearer ${token}` },
    })
  );
}

export async function createVenue(token, venueData) {
  return wrapResponse(
    axios.post(`${API_BASE_URL}/api/venues/addVenue`, venueData, { // Changed to /addVenue
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    })
  );
}

export async function updateVenue(token, venueId, venueData) {
  return wrapResponse(
    axios.put(`${API_BASE_URL}/api/venues/${venueId}`, venueData, {
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    })
  );
}

export async function deleteVenue(token, venueId) {
  return wrapResponse(
    axios.delete(`${API_BASE_URL}/api/venues/${venueId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
  );
}

// ======= NOTIFICATION API =======
export async function getNotifications() {
  return wrapResponse(
    axios.get(`${API_BASE_URL}/api/notifications/all`)
  );
}

export async function createNotification(notificationData) {
  return wrapResponse(
    axios.post(`${API_BASE_URL}/api/notifications`, notificationData, {
      headers: { "Content-Type": "application/json" },
    })
  );
}

export async function markNotificationRead(notificationId) {
  return wrapResponse(
    axios.put(`${API_BASE_URL}/api/notifications/read/${notificationId}`)
  );
}

export async function deleteNotification(notificationId) {
  return wrapResponse(
    axios.delete(`${API_BASE_URL}/api/notifications/${notificationId}`)
  );
}

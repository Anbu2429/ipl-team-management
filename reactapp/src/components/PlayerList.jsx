import React, { useState, useEffect } from "react";
import axios from "axios";

const PlayerList = ({ refresh, role }) => {
  const [players, setPlayers] = useState([]);
  const [message, setMessage] = useState("");

  // Filtering states
  const [searchName, setSearchName] = useState("");
  const [searchTeam, setSearchTeam] = useState("");
  const [searchRole, setSearchRole] = useState("");

  // Sorting states
  const [sortField, setSortField] = useState("playerName");
  const [sortOrder, setSortOrder] = useState("asc");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const fetchPlayers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8081/api/players/allPlayers",
        { withCredentials: true }
      );
      setPlayers(response.data);
    } catch (error) {
      console.error("Error fetching players:", error.response || error.message);
      setMessage("Failed to fetch players ❌");
    }
  };

  const handleDelete = async (id) => {
    if (role !== "Admin") return; // Only Admin can delete
    try {
      await axios.delete(
        `https://8080-cafdbabfcdddccfdbfdedaafddd.premiumproject.examly.io/api/players/${id}`,
        { withCredentials: true }
      );
      setMessage(`Player deleted successfully ✅`);
      fetchPlayers();
    } catch (error) {
      console.error("Error deleting player:", error.response || error.message);
      setMessage("Failed to delete player ❌");
    }
  };

  useEffect(() => {
    fetchPlayers();
  }, [refresh]);

  // Filtering
  const filteredPlayers = players.filter((player) => {
    return (
      player.playerName.toLowerCase().includes(searchName.toLowerCase()) &&
      player.team.toLowerCase().includes(searchTeam.toLowerCase()) &&
      player.role.toLowerCase().includes(searchRole.toLowerCase())
    );
  });

 
  // Sorting
  const sortedPlayers = [...filteredPlayers].sort((a, b) => {
    const valA = a[sortField]?.toString().toLowerCase();
    const valB = b[sortField]?.toString().toLowerCase();
    if (valA < valB) return sortOrder === "asc" ? -1 : 1;
    if (valA > valB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedPlayers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPlayers = sortedPlayers.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="container mt-4">
      <h4 className="mb-3">Player List</h4>

      {/* Search Filters */}
      <div className="row mb-3">
        <div className="col-md-4">
          <input
            type="text"
            placeholder="Search by Name"
            className="form-control"
            value={searchName}
            onChange={(e) => {
              setSearchName(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <div className="col-md-4">
          <input
            type="text"
            placeholder="Search by Team"
            className="form-control"
            value={searchTeam}
            onChange={(e) => {
              setSearchTeam(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <div className="col-md-4">
          <input
            type="text"
            placeholder="Search by Role"
            className="form-control"
            value={searchRole}
            onChange={(e) => {
              setSearchRole(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* Sorting Controls */}
      <div className="d-flex justify-content-between mb-3">
        <select
          className="form-select w-50"
          value={sortField}
          onChange={(e) => setSortField(e.target.value)}
        >
          <option value="playerName">Sort by Name</option>
          <option value="team">Sort by Team</option>
          <option value="role">Sort by Role</option>
          <option value="age">Sort by Age</option>
          <option value="runs">Sort by Runs</option>
        </select>
        <button
          className="btn btn-outline-primary ms-2"
          onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
        >
         
          {sortOrder === "asc" ? "⬆ Asc" : "⬇ Desc"}
        </button>
      </div>

      {/* Status Message */}
      {message && (
        <div
          className="alert mt-2"
          style={{ color: message.includes("❌") ? "red" : "green" }}
        >
          {message}
        </div>
      )}

      {/* Player Cards */}
      {paginatedPlayers.length === 0 ? (
        <p>No players found.</p>
      ) : (
        <div className="row">
          {paginatedPlayers.map((player) => (
            <div key={player.id} className="col-md-4">
              <div className="card shadow-sm mb-3">
                <div className="card-body">
                  <h5 className="card-title">{player.playerName}</h5>
                  <p className="card-text">
                    <strong>Team:</strong> {player.team} <br />
                    <strong>Role:</strong> {player.role} <br />
                    <strong>Age:</strong> {player.age} <br />
                    <strong>Runs:</strong> {player.runs}
                  </p>
                  {role === "Admin" && (
                    <button
                      className="btn btn-danger w-100"
                      onClick={() => handleDelete(player.id)}
                    >
                      Delete Player
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-3">
          <button
            className="btn btn-outline-secondary me-2"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Previous
          </button>
          <span className="align-self-center">
            Page {currentPage} of {totalPages}
          </span>
          <button
            className="btn btn-outline-secondary ms-2"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default PlayerList;


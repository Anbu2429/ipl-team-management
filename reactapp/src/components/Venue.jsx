import React, { useState, useEffect } from "react";
import axios from "axios";

const VenueList = ({ role }) => {
  const [venues, setVenues] = useState([]);
  const [formVisible, setFormVisible] = useState(false);
  const [editingVenue, setEditingVenue] = useState(null);
  const [formData, setFormData] = useState({ name: "", location: "", capacity: "" });
  const [message, setMessage] = useState("");

  // Filters
  const [searchName, setSearchName] = useState("");
  const [searchLocation, setSearchLocation] = useState("");

  // Sorting
  const [sortField, setSortField] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const canManage = ["Admin", "Team Owner", "Manager"].includes(role);

  const BASE_URL = "http://localhost:8081/api/venues";

  // Fetch venues
  const fetchVenues = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/allVenues`, { withCredentials: true });
      setVenues(res.data);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to fetch venues");
    }
  };

  useEffect(() => {
    fetchVenues();
  }, []);

  // Create / Update Venue
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.location || !formData.capacity) {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    try {
      if (editingVenue) {
        await axios.put(`${BASE_URL}/${editingVenue.id}`, formData, { withCredentials: true });
        setMessage("✅ Venue updated successfully");
      } else {
        await axios.post(`${BASE_URL}/addVenue`, formData, { withCredentials: true });
        setMessage("✅ Venue created successfully");
      }
      window.dispatchEvent(new CustomEvent("venueUpdated"))
      setFormData({ name: "", location: "", capacity: "" });
      setEditingVenue(null);
      setFormVisible(false);
      fetchVenues();
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to save venue");
    }
  };
  
  // Delete venue
  const handleDelete = async (id) => {
    if (!canManage) return;
    if (!window.confirm("Are you sure you want to delete this venue?")) return;
    
    try {
      await axios.delete(`${BASE_URL}/${id}`, { withCredentials: true });
      setMessage("✅ Venue deleted successfully");
      fetchVenues();
      window.dispatchEvent(new CustomEvent("venueUpdated"))
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to delete venue");
    }
  };

  // Edit venue
  const handleEdit = (venue) => {
    setEditingVenue(venue);
    setFormData({
      name: venue.name,
      location: venue.location,
      capacity: venue.capacity,
    });
    setFormVisible(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Filter and sort
  const filteredVenues = venues.filter(
    (v) =>
      v.name.toLowerCase().includes(searchName.toLowerCase()) &&
      v.location.toLowerCase().includes(searchLocation.toLowerCase())
  );

  const sortedVenues = [...filteredVenues].sort((a, b) => {
    const valA = a[sortField]?.toString().toLowerCase();
    const valB = b[sortField]?.toString().toLowerCase();
    if (valA < valB) return sortOrder === "asc" ? -1 : 1;
    if (valA > valB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sortedVenues.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedVenues = sortedVenues.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="container mt-4">
      <h4 className="mb-3">Venue Management</h4>

      {/* Create Venue Button */}
      {canManage && !formVisible && (
        <button className="btn btn-primary mb-3" onClick={() => setFormVisible(true)}>
          + Create Venue
        </button>
      )}

      {/* Form */}
      {formVisible && canManage && (
        <form onSubmit={handleSubmit} className="card p-3 mb-4 shadow-sm">
          <h5>{editingVenue ? "Edit Venue" : "Add New Venue"}</h5>
          <div className="row">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control mb-2"
                placeholder="Venue Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control mb-2"
                placeholder="Location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>
            <div className="col-md-3">
              
            				 <input
                type="number"
                className="form-control mb-2"
                placeholder="Capacity"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
              />
            </div>
            <div className="col-md-1 d-grid">
              <button className="btn btn-primary mb-2" type="submit">
                {editingVenue ? "Update" : "Create"}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Filters */}
      <div className="row mb-3">
        <div className="col-md-6">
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
        <div className="col-md-6">
          <input
            type="text"
            placeholder="Search by Location"
            className="form-control"
            value={searchLocation}
            onChange={(e) => {
              setSearchLocation(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* Sorting */}
      <div className="d-flex justify-content-between mb-3">
        <select
          className="form-select w-50"
          value={sortField}
          onChange={(e) => setSortField(e.target.value)}
        >
          <option value="name">Sort by Name</option>
          <option value="location">Sort by Location</option>
          <option value="capacity">Sort by Capacity</option>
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

            {/* Venue Cards */}
      {paginatedVenues.length === 0 ? (
        <p>No venues found.</p>
      ) : (
        <div className="row">
          {paginatedVenues.map((venue) => (
            <div key={venue.id} className="col-md-4">
              <div className="card shadow-sm mb-3">
                <div className="card-body">
                  <h5 className="card-title">{venue.name}</h5>
                  <p className="card-text">
                    <strong>Location:</strong> {venue.location} <br />
                    <strong>Capacity:</strong> {venue.capacity}
                  </p>
                  {canManage && (
                    <>
                      <button
                        className="btn btn-outline-primary w-100 mb-2"
                        onClick={() => handleEdit(venue)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger w-100"
                        onClick={() => handleDelete(venue.id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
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

export default VenueList;
package com.examly.springapp.service;

import com.examly.springapp.model.Venue;
import com.examly.springapp.repository.VenueRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class VenueService {

    private final VenueRepository venueRepository;

    public VenueService(VenueRepository venueRepository) {
        this.venueRepository = venueRepository;
    }

    // Get all venues
    public List<Venue> getAllVenues() {
        return venueRepository.findAll();
    }

    // Get a venue by ID
    public Venue getVenueById(Long id) {
        return venueRepository.findById(id).orElse(null);
    }

    // Save a new venue
    public Venue saveVenue(Venue venue) {
        return venueRepository.save(venue);
    }

    // Update an existing venue
    public Venue updateVenue(Venue venue) {
        Optional<Venue> existingVenue = venueRepository.findById(venue.getId());
        if (existingVenue.isPresent()) {
            return venueRepository.save(venue);
        } else {
            return null;
        }
    }

    // Delete a venue
    public boolean deleteVenue(Long id) {
        if (venueRepository.existsById(id)) {
            venueRepository.deleteById(id);
            return true;
        }
        return false;
    }
}

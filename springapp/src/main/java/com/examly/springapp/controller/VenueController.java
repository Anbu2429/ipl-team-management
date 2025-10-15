package com.examly.springapp.controller;

import com.examly.springapp.model.Venue;
import com.examly.springapp.service.VenueService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/venues")
public class VenueController {

    private final VenueService venueService;

    public VenueController(VenueService venueService) {
        this.venueService = venueService;
    }

    // Add new venue
    @PostMapping("/addVenue")
    public ResponseEntity<Venue> addVenue(@RequestBody Venue venue) {
        return ResponseEntity.ok(venueService.saveVenue(venue));
    }

    // Update venue by ID
    @PutMapping("/{id}")
    public ResponseEntity<Venue> updateVenue(@PathVariable Long id, @RequestBody Venue venue) {
        venue.setId(id);
        Venue updatedVenue = venueService.updateVenue(venue);

        if (updatedVenue == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(updatedVenue);
    }

    // Get all venues
    @GetMapping("/allVenues")
    public ResponseEntity<List<Venue>> getAllVenues() {
        return ResponseEntity.ok(venueService.getAllVenues());
    }

    // Get venue by ID
    @GetMapping("/{id}/details")
    public ResponseEntity<Venue> getVenueById(@PathVariable Long id) {
        Venue venue = venueService.getVenueById(id);
        if (venue == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(venue);
    }

    // Delete venue
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteVenue(@PathVariable Long id) {
        boolean deleted = venueService.deleteVenue(id);
        if (deleted) {
            return ResponseEntity.ok("Venue deleted successfully!");
        }
        return ResponseEntity.notFound().build();
    }
}

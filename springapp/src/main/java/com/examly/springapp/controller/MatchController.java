package com.examly.springapp.controller;

import com.examly.springapp.model.Match;
import com.examly.springapp.model.Venue;
import com.examly.springapp.service.MatchService;
import com.examly.springapp.repository.VenueRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/matches")
@CrossOrigin(origins = "http://localhost:3000")
public class MatchController {

    private final MatchService matchService;
    private final VenueRepository venueRepository;

    public MatchController(MatchService matchService, VenueRepository venueRepository) {
        this.matchService = matchService;
        this.venueRepository = venueRepository;
    }

    @PostMapping("/addMatch")
    public ResponseEntity<Match> addMatch(@RequestBody Match match) {
        // Fetch the venue entity from DB
        Venue venue = venueRepository.findById(match.getVenue().getId())
                .orElseThrow(() -> new RuntimeException("Venue not found"));
        match.setVenue(venue);

        Match savedMatch = matchService.saveMatch(match);
        return ResponseEntity.ok(savedMatch);
    }

    @GetMapping("/allMatches")
    public ResponseEntity<List<Match>> getAllMatches() {
        return ResponseEntity.ok(matchService.getAllMatches());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Match> updateMatch(@PathVariable Long id, @RequestBody Match match) {
        match.setId(id);
        Venue venue = venueRepository.findById(match.getVenue().getId())
                .orElseThrow(() -> new RuntimeException("Venue not found"));
        match.setVenue(venue);

        Match updatedMatch = matchService.updateMatch(match);
        if (updatedMatch == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(updatedMatch);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteMatch(@PathVariable Long id) {
        boolean deleted = matchService.deleteMatch(id);
        if (deleted) return ResponseEntity.ok("Match deleted successfully!");
        return ResponseEntity.notFound().build();
    }
}

package com.examly.springapp.service;

import com.examly.springapp.model.Match;
import com.examly.springapp.repository.MatchRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MatchService {

    private final MatchRepository matchRepository;

    public MatchService(MatchRepository matchRepository) {
        this.matchRepository = matchRepository;
    }

    // Get all matches
    public List<Match> getAllMatches() {
        return matchRepository.findAll();
    }

    // Get a match by ID
    public Match getMatchById(Long id) {
        return matchRepository.findById(id).orElse(null);
    }

    // Save a new match
    public Match saveMatch(Match match) {
        return matchRepository.save(match);
    }

    // Update an existing match
    public Match updateMatch(Match match) {
        Optional<Match> existingMatch = matchRepository.findById(match.getId());
        if (existingMatch.isPresent()) {
            return matchRepository.save(match);
        } else {
            return null;
        }
    }

    // Delete a match
    public boolean deleteMatch(Long id) {
        if (matchRepository.existsById(id)) {
            matchRepository.deleteById(id);
            return true;
        }
        return false;
    }
}

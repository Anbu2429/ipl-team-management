package com.examly.springapp.service;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import com.examly.springapp.exception.TeamNotFoundException;
import com.examly.springapp.model.Team;
import com.examly.springapp.model.Player;
import com.examly.springapp.repository.TeamRepository;
import com.examly.springapp.repository.PlayerRepository;

@Service
public class TeamService {

    private final TeamRepository teamRepository;
    private final PlayerRepository playerRepository;

    public TeamService(TeamRepository teamRepository, PlayerRepository playerRepository) {
        this.teamRepository = teamRepository;
        this.playerRepository = playerRepository;
    }

    public List<Team> getAllTeams() {
        return teamRepository.findAll();
    }

    public Team getTeamById(Long id) {
        return teamRepository.findById(id).orElse(null);
    }

    public Team saveTeam(Team team) {
        return teamRepository.save(team);
    }

    public Team updateTeam(Team team) {
        Optional<Team> existingTeam = teamRepository.findById(team.getId());
        if (existingTeam.isPresent()) {
            return teamRepository.save(team);
        } else {
            return null;
        }
    }

    public List<Team> getTeamsSortedByName() {
        return teamRepository.findAll()
                .stream()
                .sorted(Comparator.comparing(Team::getName))
                .toList();
    }

    public void deleteTeam(Long id) {
        if (!teamRepository.existsById(id)) {
            throw new TeamNotFoundException("Team not found with id " + id);
        }
        teamRepository.deleteById(id);
    }
}

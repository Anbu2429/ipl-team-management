package com.examly.springapp.service;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import com.examly.springapp.exception.PlayerNotFoundException;
import com.examly.springapp.model.Player;
import com.examly.springapp.repository.PlayerRepository;

@Service
public class PlayerService {
    private PlayerRepository playerRepository;

    public PlayerService(PlayerRepository playerRepository)
    {
        this.playerRepository=playerRepository;
    }
    public List<Player>getAllPlayers()
    {
        return playerRepository.findAll();
    }
    public Player getPlayerById(Long id)
    {
        return playerRepository.findById(id).orElse(null);
    }
    public Player savePlayer(Player player)
    {
        return playerRepository.save(player);
    }
    public Player updatePlayer(Player player)
    {
        Optional<Player>existingPlayer = playerRepository.findById(player.getId());
        if(existingPlayer.isPresent())
        {
            return playerRepository.save(player);
        }
        else
        {
            return null;
        }
    }
    public List<Player>getPlayersByRole(String role)
    {
        return playerRepository.findByRole(role);
    }
    public List<Player>getPlayersSortedByTeam()
    {
        return playerRepository.findAll()
                               .stream()
                               .sorted(Comparator.comparing(Player::getTeam))
                               .toList();
    }
    public void deletePlayer(Long id)
    {
        if(!playerRepository.existsById(id))
        {
            throw new PlayerNotFoundException("Player not found with id "+ id);
        }
        playerRepository.deleteById(id);
    }
}

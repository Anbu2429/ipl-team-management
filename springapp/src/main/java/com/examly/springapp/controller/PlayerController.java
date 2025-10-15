package com.examly.springapp.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.examly.springapp.model.Player;
import com.examly.springapp.service.PlayerService;

@CrossOrigin(origins ="http://localhost:3000")
@RestController
@RequestMapping("/api/players")
public class PlayerController {
    private final PlayerService playerService;

    public PlayerController(PlayerService playerService) {
        this.playerService = playerService;
    }

    @PostMapping("/addPlayer")
    public ResponseEntity<Player> addPlayer(@RequestBody Player player) {
        return ResponseEntity.ok(playerService.savePlayer(player));
    }
    @PutMapping
    public ResponseEntity<Player> updatePlayer(@PathVariable Long id, @RequestBody Player player) {
        player.setId(id);
        Player updatedPlayer = playerService.updatePlayer(player);

        if (updatedPlayer == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(updatedPlayer);
    }
    @GetMapping("/allPlayers")
    public ResponseEntity<List<Player>> getAllPlayers() {
        return ResponseEntity.ok(playerService.getAllPlayers());
    }

    @GetMapping("/byRole")
    public ResponseEntity<List<Player>> getPlayersByRole(@RequestParam String role) {
        return ResponseEntity.ok(playerService.getPlayersByRole(role));
    }

    @GetMapping("/sortedByTeam")
    public ResponseEntity<List<Player>> getPlayersSortedByTeam() {
        return ResponseEntity.ok(playerService.getPlayersSortedByTeam());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deletePlayer(@PathVariable Long id) {
        playerService.deletePlayer(id);
        return ResponseEntity.ok("Player deleted successfully!");
    }
}
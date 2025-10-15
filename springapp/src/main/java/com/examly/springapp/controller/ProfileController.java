package com.examly.springapp.controller;

import com.examly.springapp.dto.ProfileUpdateDTO;
import com.examly.springapp.model.Profile;
import com.examly.springapp.service.ProfileService;
import com.examly.springapp.configuration.JWTUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Optional;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
@CrossOrigin(
        origins = {"http://localhost:3000"},
        allowCredentials = "true"
)
public class ProfileController {

    private final ProfileService profileService;
    private final JWTUtil jwtUtil;

    // 🔹 Get profile by ID
    @GetMapping("/{id}")
    public ResponseEntity<Profile> getProfileById(@PathVariable Long id) {
        Optional<Profile> profile = profileService.getProfileById(id);
        return profile.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    // 🔹 Update profile (multipart/form-data to accept avatar)
    @PutMapping("/{id}")
    public ResponseEntity<Profile> updateProfile(
            @PathVariable Long id,
            @RequestPart("profile") ProfileUpdateDTO dto,
            @RequestPart(value = "avatar", required = false) MultipartFile avatar,
            @RequestHeader("Authorization") String authHeader
    ) throws IOException {

        // 🔹 Verify JWT
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(401).build();
        }
        String token = authHeader.substring(7);

        String username = jwtUtil.extractUsername(token);
        Optional<Profile> existingOpt = profileService.getProfileById(id);
        if (existingOpt.isEmpty() || !existingOpt.get().getEmail().equals(username)) {
            return ResponseEntity.status(403).build();
        }


        Profile profile = existingOpt.get();
        profile.setName(dto.getName());
        profile.setAge(dto.getAge());
        profile.setTeam(dto.getTeam());
        profile.setPlayerRole(dto.getPlayerRole());
        profile.setRuns(dto.getRuns());
        profile.setMatches(dto.getMatches());
        profile.setWickets(dto.getWickets());
        profile.setStrikeRate(dto.getStrikeRate());
        profile.setAchievements(dto.getAchievements());

        // 🔹 Convert uploaded avatar to Base64
        if (avatar != null && !avatar.isEmpty()) {
            byte[] bytes = avatar.getBytes();
            String base64 = java.util.Base64.getEncoder().encodeToString(bytes);
            profile.setAvatar(base64);
        }

        Profile updated = profileService.saveOrUpdateProfile(profile);
        return ResponseEntity.ok(updated);
    }
}

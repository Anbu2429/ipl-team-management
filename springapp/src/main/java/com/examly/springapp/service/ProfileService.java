	package com.examly.springapp.service;

import com.examly.springapp.model.Profile;
import com.examly.springapp.repository.ProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final ProfileRepository profileRepository;

    // 🔹 Get all profiles (useful for admin or player list)
    public List<Profile> getAllProfiles() {
        return profileRepository.findAll();
    }

    // 🔹 Get profile by ID
    public Optional<Profile> getProfileById(Long id) {
        return profileRepository.findById(id);
    }

    // 🔹 Get profile by email (for logged-in user)
    public Optional<Profile> getProfileByEmail(String email) {
        return profileRepository.findByEmail(email);
    }

    // 🔹 Get all players of a specific team
    public List<Profile> getProfilesByTeam(String team) {
        return profileRepository.findByTeam(team);
    }

    // 🔹 Save or update a profile
    public Profile saveOrUpdateProfile(Profile profile) {
        return profileRepository.save(profile);
    }

    // 🔹 Delete a profile by ID
    public void deleteProfile(Long id) {
        profileRepository.deleteById(id);
    }
}

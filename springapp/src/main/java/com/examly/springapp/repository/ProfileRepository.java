package com.examly.springapp.repository;

import com.examly.springapp.model.Profile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProfileRepository extends JpaRepository<Profile, Long> {

    // 🔹 Find profile by player name
    Optional<Profile> findByName(String name);

    // 🔹 Find profile by email (useful for login/profile fetch)
    Optional<Profile> findByEmail(String email);

    // 🔹 Find all players belonging to a team
    List<Profile> findByTeam(String team);

    // 🔹 Check if email already exists (for validation)
    boolean existsByEmail(String email);
}

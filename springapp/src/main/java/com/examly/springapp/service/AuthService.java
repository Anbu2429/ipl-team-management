package com.examly.springapp.service;

import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.examly.springapp.dto.AuthResponse;
import com.examly.springapp.dto.LoginRequest;
import com.examly.springapp.dto.SignupRequest;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    /**
     * Signup for new users (Players or Admins)
     */
    public AuthResponse signup(SignupRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            return new AuthResponse(false, "Email already registered");
        }

        User user = new User();
        user.setName(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // Ensure role is always set
        if (request.getRole() != null && !request.getRole().isBlank()) {
            user.setRole(request.getRole());
        } else {
            user.setRole("Player"); // Default role
        }

        userRepository.save(user);
        return new AuthResponse(true, "Signup successful");
    }

    /**
     * Login for both Admin and Player
     */
    public AuthResponse login(LoginRequest request) {
        // 👑 Hardcoded Admin login
        if ("admin@gmail.com".equalsIgnoreCase(request.getEmail()) &&
            "admin".equals(request.getPassword())) {
            String token = "dummy-admin-token"; // Replace with real JWT later
            return new AuthResponse(true, "Admin login successful", token, "Admin");
        }

        // 🔹 Player login from DB
        return userRepository.findByEmail(request.getEmail())
                .map(user -> {
                    if (passwordEncoder.matches(request.getPassword(), user.getPassword())) {
                        String token = "dummy-player-token"; // Replace with real JWT later
                        return new AuthResponse(true, "Login successful", token, user.getRole());
                    }
                    return new AuthResponse(false, "Invalid password");
                })
                .orElse(new AuthResponse(false, "User not found"));
    }
}

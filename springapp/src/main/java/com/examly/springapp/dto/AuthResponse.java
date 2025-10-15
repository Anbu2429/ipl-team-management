package com.examly.springapp.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    private boolean success;  // NEW
    private String message;   // already exists
    private String token;     // optional for login
    private String role;

    // Constructors for convenience
    public AuthResponse(boolean success, String message) {
        this.success = success;
        this.message = message;
    }
}

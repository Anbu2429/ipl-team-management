package com.examly.springapp.controller;

import com.examly.springapp.model.User;
import com.examly.springapp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserService userService;

    // Get profile by email
    @GetMapping("/{email}")
    public User getProfile(@PathVariable String email) {
        Optional<User> userOpt = userService.getUserByEmail(email);
        return userOpt.orElse(null);
    }

    // Update profile
    @PutMapping("/{email}")
    public User updateProfile(@PathVariable String email, @RequestBody User updatedUser) {
        Optional<User> userOpt = userService.getUserByEmail(email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setName(updatedUser.getName());
            user.setAge(updatedUser.getAge());
            user.setTeam(updatedUser.getTeam());
            user.setPlayerRole(updatedUser.getPlayerRole());
            user.setRuns(updatedUser.getRuns());
            return userService.updateUser(user);
        }
        return null;
    }
}

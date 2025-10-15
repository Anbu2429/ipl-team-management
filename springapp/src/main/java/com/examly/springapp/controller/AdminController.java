package com.examly.springapp.controller;

import com.examly.springapp.model.Admin;
import com.examly.springapp.service.AdminService;
import com.examly.springapp.configuration.JWTUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import org.springframework.security.core.authority.SimpleGrantedAuthority;

import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.Collections;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    @Autowired
    private JWTUtil jwtUtil;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    // LOGIN - Admin or Player login with JWT
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> loginData) {
        String email = loginData.get("email");
        String password = loginData.get("password");
        String role = loginData.get("role");

        Map<String, String> response = new HashMap<>();

        if ("Admin".equalsIgnoreCase(role)) {
            Admin admin = adminService.login(email, password);

            if (admin == null) {
                response.put("success", "false");
                response.put("message", "Invalid email or password");
                return ResponseEntity.status(401).body(response);
            }

            // Generate JWT with ROLE_ADMIN authority
            String token = jwtUtil.generateToken(
                admin.getUsername(),
                Collections.singletonList(new SimpleGrantedAuthority("ROLE_ADMIN"))
            );
System.out.println(token);
            response.put("success", "true");
            response.put("token", token);
            response.put("message", "Login successful");
            response.put("role", "Admin");

            return ResponseEntity.ok(response);
        }

       
        if ("Player".equalsIgnoreCase(role)) {
            // Generate JWT with ROLE_PLAYER authority
            String token = jwtUtil.generateToken(
                email,
                Collections.singletonList(new SimpleGrantedAuthority("ROLE_PLAYER"))
            );

            response.put("success", "true");
            response.put("token", token);
            response.put("message", "Player login successful");
            response.put("role", "Player");

            return ResponseEntity.ok(response);
        }

        response.put("success", "false");
        response.put("message", "Invalid role");
        return ResponseEntity.status(400).body(response);
    }

    // CREATE - Add new admin
    @PostMapping
    public ResponseEntity<Admin> addAdmin(@RequestBody Admin admin) {
        Admin savedAdmin = adminService.saveAdmin(admin);
        return ResponseEntity.ok(savedAdmin);
    }

    // READ - Get all admins
    @GetMapping
    public ResponseEntity<List<Admin>> getAllAdmins() {
        return ResponseEntity.ok(adminService.getAllAdmins());
    }

    // UPDATE - Update admin by ID
    @PutMapping("/{id}")
    public ResponseEntity<Admin> updateAdmin(@PathVariable Long id, @RequestBody Admin admin) {
        admin.setId(id);
        Admin updatedAdmin = adminService.updateAdmin(admin);
        if (updatedAdmin == null) {
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.ok(updatedAdmin);
    }

    // DELETE - Delete admin by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAdmin(@PathVariable Long id) {
        boolean deleted = adminService.deleteAdmin(id);
        if (!deleted) {
            return ResponseEntity.status(404).body("Admin not found!");
        }
        return ResponseEntity.ok("Admin deleted successfully!");
    }
}

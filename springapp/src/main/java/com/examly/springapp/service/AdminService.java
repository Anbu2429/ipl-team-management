package com.examly.springapp.service;

import com.examly.springapp.model.Admin;
import com.examly.springapp.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AdminService {

    @Autowired
    private AdminRepository adminRepository;

    /**
     * Admin login method
     * @param email - admin email
     * @param password - admin password
     * @return Admin object if login successful, null otherwise
     */
    public Admin login(String email, String password) {
        // 1️⃣ Hardcoded admin credentials (super admin)
        if ("admin@gmail.com".equalsIgnoreCase(email) && "admin".equals(password)) {
            Admin admin = new Admin();
            admin.setUsername(email); // Use email as username
            admin.setPassword(password);
            return admin;
        }

        // 2️⃣ Check database for admin credentials
        Optional<Admin> optionalAdmin = adminRepository.findByUsername(email);
        if (optionalAdmin.isPresent()) {
            Admin admin = optionalAdmin.get();

            // Simple plaintext password check — replace with hashed password logic later
            if (admin.getPassword().equals(password)) {
                return admin;
            }
        }

        // 3️⃣ If no match, login fails
        return null;
    }

    /**
     * Get admin by username/email
     */
    public Admin getAdminByUsername(String username) {
        return adminRepository.findByUsername(username).orElse(null);
    }

    /**
     * Save new admin
     */
    public Admin saveAdmin(Admin admin) {
        return adminRepository.save(admin);
    }

    /**
     * Get all admins
     */
    public List<Admin> getAllAdmins() {
        return adminRepository.findAll();
    }

    /**
     * Update existing admin
     */
    public Admin updateAdmin(Admin admin) {
        if (admin.getId() == null || !adminRepository.existsById(admin.getId())) {
            return null;
        }
        return adminRepository.save(admin);
    }

    /**
     * Delete admin by ID
     */
    public boolean deleteAdmin(Long id) {
        if (!adminRepository.existsById(id)) {
            return false;
        }
        adminRepository.deleteById(id);
        return true;
    }
}

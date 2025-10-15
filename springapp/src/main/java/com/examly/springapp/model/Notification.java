package com.examly.springapp.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Entity
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "notifications")
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String message;

    @Column(name = "`type`", nullable = false)
    private String type = "Info"; // Default value set here

    @Column(name = "`read`", nullable = false)
    private boolean read = false;

    @Column(name = "`timestamp`", nullable = false)
    private LocalDateTime timestamp = LocalDateTime.now();
}
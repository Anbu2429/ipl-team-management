package com.examly.springapp.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.List;

@Entity
@Table(name = "profiles")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Basic Info
    private String name;
    private int age;
    private String team;
    private String playerRole;
    private String email;

    // Store avatar as Base64 string
    @Lob
    @Column(columnDefinition = "TEXT")
    private String avatar;

    // Player Stats
    private int matches;
    private int runs;
    private int wickets;
    private double strikeRate;

    // Achievements list (stored as JSON string or as ElementCollection)
    @ElementCollection
    private List<String> achievements;
}

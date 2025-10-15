package com.examly.springapp.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonFormat;

@Data
@Entity
@Table(name = "matches")
public class Match {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String team1;

    @Column(nullable = false)
    private String team2;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "venue_id", nullable = false)
    @JsonBackReference
    private Venue venue;

    // ✅ Ensure proper serialization for frontend datetime-local input
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm")
    @Column(name = "match_date_time", nullable = false)
    private LocalDateTime matchDateTime;

    @Column(nullable = false)
    private String status; // Scheduled, Live, Completed
}

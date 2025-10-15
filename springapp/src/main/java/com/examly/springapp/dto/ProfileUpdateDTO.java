package com.examly.springapp.dto;

import lombok.Data;
import java.util.List;

@Data
public class ProfileUpdateDTO {
    private String name;
    private int age;
    private String team;
    private String playerRole;
    private int matches;
    private int runs;
    private int wickets;
    private double strikeRate;
    private List<String> achievements;
}

package com.carbontracker.dto;

public class ChallengeDTO {
    public Long id;
    public String title;
    public String description;
    public double co2Saved;
    public boolean completed;

    public ChallengeDTO() {}

    public ChallengeDTO(Long id, String title, String description, double co2Saved, boolean completed) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.co2Saved = co2Saved;
        this.completed = completed;
    }
}

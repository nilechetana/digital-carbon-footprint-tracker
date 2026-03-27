package com.carbontracker.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Activity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;
    private String category;
    private double amount; // units (km, kWh, meals, etc.)
    private double emissionKg; // calculated emission
    private LocalDateTime timestamp;

    public Activity() {}

    public Activity(Long userId, String category, double amount, double emissionKg, LocalDateTime timestamp) {
        this.userId = userId;
        this.category = category;
        this.amount = amount;
        this.emissionKg = emissionKg;
        this.timestamp = timestamp;
    }

    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }
    public double getEmissionKg() { return emissionKg; }
    public void setEmissionKg(double emissionKg) { this.emissionKg = emissionKg; }
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}

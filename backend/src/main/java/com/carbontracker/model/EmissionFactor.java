package com.carbontracker.model;

import jakarta.persistence.*;

@Entity
public class EmissionFactor {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String category; // e.g., travel, electricity, food, shopping
    private String unit; // e.g., kgCO2_per_km, kgCO2_per_kWh, kgCO2_per_meal
    private double factor; // kg CO2 per unit

    public EmissionFactor() {}

    public EmissionFactor(String category, String unit, double factor) {
        this.category = category;
        this.unit = unit;
        this.factor = factor;
    }

    public Long getId() { return id; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getUnit() { return unit; }
    public void setUnit(String unit) { this.unit = unit; }
    public double getFactor() { return factor; }
    public void setFactor(double factor) { this.factor = factor; }
}

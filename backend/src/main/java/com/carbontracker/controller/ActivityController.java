package com.carbontracker.controller;

import com.carbontracker.dto.ActivityDTO;
import com.carbontracker.model.Activity;
import com.carbontracker.repository.ActivityRepository;
import com.carbontracker.service.EmissionCalculationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;
import java.util.ArrayList;
import java.util.HashMap;

@RestController
@RequestMapping("/api")
public class ActivityController {

    private final ActivityRepository activityRepository;
    private final EmissionCalculationService emissionService;

    public ActivityController(ActivityRepository activityRepository, EmissionCalculationService emissionService) {
        this.activityRepository = activityRepository;
        this.emissionService = emissionService;
    }

    @PostMapping("/activities")
    public ResponseEntity<Activity> logActivity(@RequestBody ActivityDTO dto) {
        Activity a = new Activity();
        a.setUserId(dto.userId);
        a.setCategory(dto.category);
        a.setAmount(dto.amount);
        a.setTimestamp(LocalDateTime.now());
        double emission = emissionService.calculateEmission(a);
        a.setEmissionKg(emission);
        Activity saved = activityRepository.save(a);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/footprint/today")
    public ResponseEntity<Double> todayFootprint(@RequestParam Long userId) {
        LocalDate today = LocalDate.now();
        LocalDateTime start = today.atStartOfDay();
        LocalDateTime end = today.atTime(LocalTime.MAX);
        List<Activity> activities = activityRepository.findByUserIdAndTimestampBetween(userId, start, end);
        double sum = activities.stream().mapToDouble(Activity::getEmissionKg).sum();
        return ResponseEntity.ok(sum);
    }

    @GetMapping("/footprint/weekly")
    public ResponseEntity<List<Map<String, Object>>> weeklyFootprint(@RequestParam Long userId) {
        LocalDate today = LocalDate.now();
        List<Map<String, Object>> weeklyData = new ArrayList<>();
        
        for (int i = 6; i >= 0; i--) {
            LocalDate date = today.minusDays(i);
            LocalDateTime start = date.atStartOfDay();
            LocalDateTime end = date.atTime(LocalTime.MAX);
            List<Activity> activities = activityRepository.findByUserIdAndTimestampBetween(userId, start, end);
            double sum = activities.stream().mapToDouble(Activity::getEmissionKg).sum();
            
            Map<String, Object> dayData = new HashMap<>();
            dayData.put("day", date.getDayOfWeek().toString().substring(0, 3));
            dayData.put("emissions", Math.round(sum * 10.0) / 10.0);
            weeklyData.add(dayData);
        }
        
        return ResponseEntity.ok(weeklyData);
    }
}

package com.carbontracker.controller;

import com.carbontracker.model.Activity;
import com.carbontracker.model.User;
import com.carbontracker.repository.ActivityRepository;
import com.carbontracker.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/leaderboard")
public class LeaderboardController {

    private final ActivityRepository activityRepository;
    private final UserRepository userRepository;

    public LeaderboardController(ActivityRepository activityRepository, UserRepository userRepository) {
        this.activityRepository = activityRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/top10")
    public ResponseEntity<List<Map<String, Object>>> getTop10() {
        LocalDate today = LocalDate.now();
        LocalDate weekStart = today.minusDays(6);
        LocalDateTime start = weekStart.atStartOfDay();
        LocalDateTime end = today.atTime(LocalTime.MAX);

        List<User> users = userRepository.findAll();
        List<Map<String, Object>> leaderboard = new ArrayList<>();

        for (User user : users) {
            List<Activity> activities = activityRepository.findByUserIdAndTimestampBetween(user.getId(), start, end);
            double weeklyScore = activities.stream().mapToDouble(Activity::getEmissionKg).sum();
            
            Map<String, Object> entry = new HashMap<>();
            entry.put("name", user.getName());
            entry.put("weeklyScore", Math.round(weeklyScore * 10.0) / 10.0);
            leaderboard.add(entry);
        }

        leaderboard.sort((a, b) -> Double.compare((Double) a.get("weeklyScore"), (Double) b.get("weeklyScore")));
        
        List<Map<String, Object>> top10 = leaderboard.stream().limit(10).collect(Collectors.toList());
        for (int i = 0; i < top10.size(); i++) {
            top10.get(i).put("rank", i + 1);
        }

        return ResponseEntity.ok(top10);
    }
}

package com.carbontracker.controller;

import com.carbontracker.dto.ChallengeDTO;
import com.carbontracker.model.Challenge;
import com.carbontracker.model.UserChallenge;
import com.carbontracker.repository.ChallengeRepository;
import com.carbontracker.repository.UserChallengeRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
public class ChallengeController {

    private final ChallengeRepository challengeRepository;
    private final UserChallengeRepository userChallengeRepository;

    public ChallengeController(ChallengeRepository challengeRepository, UserChallengeRepository userChallengeRepository) {
        this.challengeRepository = challengeRepository;
        this.userChallengeRepository = userChallengeRepository;
    }

    @GetMapping("/challenges")
    public ResponseEntity<List<ChallengeDTO>> getChallenges(@RequestParam Long userId) {
        List<Challenge> challenges = challengeRepository.findAll();
        LocalDate today = LocalDate.now();
        
        List<ChallengeDTO> dtos = challenges.stream().map(c -> {
            boolean completed = userChallengeRepository.existsByUserIdAndChallengeIdAndCompletedDate(userId, c.getId(), today);
            return new ChallengeDTO(c.getId(), c.getTitle(), c.getDescription(), c.getCo2Saved(), completed);
        }).collect(Collectors.toList());
        
        return ResponseEntity.ok(dtos);
    }

    @PostMapping("/challenges/complete")
    public ResponseEntity<?> completeChallenge(@RequestBody Map<String, Long> body) {
        Long userId = body.get("userId");
        Long challengeId = body.get("challengeId");
        LocalDate today = LocalDate.now();
        
        if (!userChallengeRepository.existsByUserIdAndChallengeIdAndCompletedDate(userId, challengeId, today)) {
            UserChallenge uc = new UserChallenge(userId, challengeId, today);
            userChallengeRepository.save(uc);
        }
        
        return ResponseEntity.ok(Map.of("message", "Challenge completed!", "pointsEarned", 50));
    }
}

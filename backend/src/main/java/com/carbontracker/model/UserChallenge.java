package com.carbontracker.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class UserChallenge {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long userId;
    private Long challengeId;
    private LocalDate completedDate;

    public UserChallenge() {}

    public UserChallenge(Long userId, Long challengeId, LocalDate completedDate) {
        this.userId = userId;
        this.challengeId = challengeId;
        this.completedDate = completedDate;
    }

    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public Long getChallengeId() { return challengeId; }
    public void setChallengeId(Long challengeId) { this.challengeId = challengeId; }
    public LocalDate getCompletedDate() { return completedDate; }
    public void setCompletedDate(LocalDate completedDate) { this.completedDate = completedDate; }
}

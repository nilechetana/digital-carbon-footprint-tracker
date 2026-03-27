package com.carbontracker.repository;

import com.carbontracker.model.UserChallenge;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface UserChallengeRepository extends JpaRepository<UserChallenge, Long> {
    List<UserChallenge> findByUserIdAndCompletedDate(Long userId, LocalDate date);
    boolean existsByUserIdAndChallengeIdAndCompletedDate(Long userId, Long challengeId, LocalDate date);
}

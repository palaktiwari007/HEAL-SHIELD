package com.healshield.service;

import com.healshield.dto.BaselineResponse;
import com.healshield.entity.UserBaseline;
import com.healshield.exception.ResourceNotFoundException;
import com.healshield.repository.UserBaselineRepository;
import org.springframework.stereotype.Service;

// Reads the user's learned personal baseline. Nothing here compares users
// against each other — every deviation is against the user's own history.
@Service
public class BaselineService {

    private final UserBaselineRepository baselineRepository;

    public BaselineService(UserBaselineRepository baselineRepository) {
        this.baselineRepository = baselineRepository;
    }

    public BaselineResponse getBaseline(Long userId) {
        UserBaseline baseline = baselineRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Baseline not found for user: " + userId));

        return new BaselineResponse(
                baseline.getAvgSleepHours(),
                baseline.getAvgSteps(),
                baseline.getMealsPerDay(),
                baseline.getMoodTrend(),
                baseline.getRoutineConsistency());
    }
}

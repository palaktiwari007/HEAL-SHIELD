package com.healshield.service;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.healshield.dto.AttentionScoreResponse;
import com.healshield.dto.BaselineResponse;
import com.healshield.dto.DashboardResponse;
import com.healshield.dto.UserResponse;
import com.healshield.entity.DailyHealthSignal;
import com.healshield.entity.User;
import com.healshield.entity.UserBaseline;
import com.healshield.exception.ResourceNotFoundException;
import com.healshield.repository.DailyHealthSignalRepository;
import com.healshield.repository.UserBaselineRepository;

// Assembles everything the dashboard screen needs in one call: the user,
// their freshly-calculated Attention Score (with explanation), and their
// baseline — so the frontend only needs one request per page load.
@Service
public class DashboardService {

    private final UserService userService;
    private final UserBaselineRepository baselineRepository;
    private final DailyHealthSignalRepository signalRepository;
    private final AttentionScoreService attentionScoreService;

    public DashboardService(UserService userService,
                             UserBaselineRepository baselineRepository,
                             DailyHealthSignalRepository signalRepository,
                             AttentionScoreService attentionScoreService) {
        this.userService = userService;
        this.baselineRepository = baselineRepository;
        this.signalRepository = signalRepository;
        this.attentionScoreService = attentionScoreService;
    }

    public DashboardResponse getDashboard(Long userId) {
        User user = userService.findUserOrThrow(userId);
        UserBaseline baseline = baselineRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Baseline not found for user: " + userId));

        Optional<DailyHealthSignal> latestSignal = signalRepository.findByUserIdOrderByDateDescCreatedAtDesc(userId)
                .stream().findFirst();

        double recentSleep = latestSignal.map(DailyHealthSignal::getSleepHours).orElse(baseline.getAvgSleepHours());
        int recentSteps = latestSignal.map(DailyHealthSignal::getSteps).orElse(baseline.getAvgSteps());
        double recentMeals = latestSignal.map(s -> (double) s.getMealsCount()).orElse(baseline.getMealsPerDay());
        String recentMood = latestSignal.map(DailyHealthSignal::getMoodTrend).orElse(baseline.getMoodTrend());

        AttentionScoreResponse score = attentionScoreService.calculate(
                user, baseline, recentSleep, recentSteps, recentMeals, recentMood, true);

        UserResponse userResponse = new UserResponse(user.getId(), user.getName(), user.getAge(), user.getEmail());
        BaselineResponse baselineResponse = new BaselineResponse(
                baseline.getAvgSleepHours(), baseline.getAvgSteps(),
                baseline.getMealsPerDay(), baseline.getMoodTrend(), baseline.getRoutineConsistency());

        return new DashboardResponse(userResponse, score, baselineResponse);
    }
}

package com.healshield.service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.healshield.dto.AttentionScoreResponse;
import com.healshield.entity.AiAttentionScore;
import com.healshield.entity.User;
import com.healshield.entity.UserBaseline;
import com.healshield.repository.AiAttentionScoreRepository;

// ============================================================================
// The core "explainable AI" of HEAL-SHIELD. For the hackathon prototype this
// is a transparent, rule-based scoring engine — NOT a diagnostic model.
//
// Weights are injected from application.properties (healshield.score.weight.*)
// so they are configurable without touching Java code, as required by the
// brief. Swap this class's internals for a real ML model / AI API call later
// without changing its public method signature — every controller that
// depends on it stays the same.
// ============================================================================
@Service
public class AttentionScoreService {

    private final AiAttentionScoreRepository scoreRepository;

    @Value("${healshield.score.weight.sleep}")
    private double sleepWeight;

    @Value("${healshield.score.weight.activity}")
    private double activityWeight;

    @Value("${healshield.score.weight.meals}")
    private double mealsWeight;

    @Value("${healshield.score.weight.mood}")
    private double moodWeight;

    public AttentionScoreService(AiAttentionScoreRepository scoreRepository) {
        this.scoreRepository = scoreRepository;
    }

    /**
     * Calculates a 0-100 Attention Score comparing recent signals against the
     * user's personal baseline, and returns the score together with the
     * plain-language reasons behind it.
     */
    public AttentionScoreResponse calculate(User user, UserBaseline baseline,
                                             double recentSleepHours, int recentSteps,
                                             double recentMealsPerDay, String recentMoodTrend,
                                             boolean persist) {

        double sleepDeviation = percentDeviation(baseline.getAvgSleepHours(), recentSleepHours);
        double activityDeviation = percentDeviation(baseline.getAvgSteps().doubleValue(), recentSteps);
        double mealsDeviation = percentDeviation(baseline.getMealsPerDay(), recentMealsPerDay);
        double moodPenalty = ("Low".equalsIgnoreCase(recentMoodTrend) || "Very low".equalsIgnoreCase(recentMoodTrend)) ? 60 : 10;

        double weighted =
                Math.max(sleepDeviation, 0) * sleepWeight +
                Math.max(activityDeviation, 0) * activityWeight +
                Math.max(mealsDeviation, 0) * mealsWeight +
                moodPenalty * moodWeight;

        int value = (int) Math.min(100, Math.round(weighted * 1.4));
        String status = classify(value);

        List<String> reasons = buildReasons(sleepDeviation, activityDeviation, mealsDeviation, recentMoodTrend);

        if (persist) {
            AiAttentionScore entity = new AiAttentionScore();
            entity.setUser(user);
            entity.setScoreValue(value);
            entity.setStatus(status);
            entity.setReasons(String.join("\n", reasons));
            scoreRepository.save(entity);
        }

        return new AttentionScoreResponse(value, status, reasons);
    }

    private double percentDeviation(Double baselineVal, double recentVal) {
        if (baselineVal == null || baselineVal == 0) return 0;
        return ((baselineVal - recentVal) / baselineVal) * 100;
    }

    private String classify(int value) {
        if (value > 80) return "High attention";
        if (value > 60) return "Moderate change detected";
        if (value > 30) return "Mild change";
        return "Normal";
    }

    private List<String> buildReasons(double sleepDev, double activityDev, double mealsDev, String moodTrend) {
        List<String> reasons = new ArrayList<>();
        if (sleepDev > 10) reasons.add("Sleep decreased by " + Math.round(sleepDev) + "%");
        if (activityDev > 10) reasons.add("Activity decreased by " + Math.round(activityDev) + "%");
        if (mealsDev > 10) reasons.add("Meal routine deviated by " + Math.round(mealsDev) + "%");
        if ("Low".equalsIgnoreCase(moodTrend) || "Very low".equalsIgnoreCase(moodTrend)) {
            reasons.add("Mood/energy trend was reported as " + moodTrend.toLowerCase());
        }
        if (reasons.isEmpty()) reasons.add("Your routine is close to your personal baseline");
        return reasons;
    }

    public List<String> reasonsFromStoredString(String stored) {
        if (stored == null || stored.isBlank()) return List.of();
        return Arrays.asList(stored.split("\n"));
    }
}

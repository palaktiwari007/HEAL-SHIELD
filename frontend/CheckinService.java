package com.healshield.service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.healshield.dto.AttentionScoreResponse;
import com.healshield.dto.CheckinRequest;
import com.healshield.dto.CheckinResponse;
import com.healshield.entity.Checkin;
import com.healshield.entity.CheckinAnswer;
import com.healshield.entity.DailyHealthSignal;
import com.healshield.entity.User;
import com.healshield.entity.UserBaseline;
import com.healshield.exception.ResourceNotFoundException;
import com.healshield.repository.CheckinAnswerRepository;
import com.healshield.repository.CheckinRepository;
import com.healshield.repository.DailyHealthSignalRepository;
import com.healshield.repository.UserBaselineRepository;

// Drives the AI Check-in flow: takes the button answers the user tapped,
// turns them into a rough "recent" snapshot, recalculates the Attention
// Score through AttentionScoreService, and stores the whole session.
@Service
public class CheckinService {

    private final CheckinRepository checkinRepository;
    private final CheckinAnswerRepository answerRepository;
    private final UserBaselineRepository baselineRepository;
    private final DailyHealthSignalRepository signalRepository;
    private final AttentionScoreService attentionScoreService;
    private final UserService userService;

    public CheckinService(CheckinRepository checkinRepository,
                           CheckinAnswerRepository answerRepository,
                           UserBaselineRepository baselineRepository,
                           DailyHealthSignalRepository signalRepository,
                           AttentionScoreService attentionScoreService,
                           UserService userService) {
        this.checkinRepository = checkinRepository;
        this.answerRepository = answerRepository;
        this.baselineRepository = baselineRepository;
        this.signalRepository = signalRepository;
        this.attentionScoreService = attentionScoreService;
        this.userService = userService;
    }

    public CheckinResponse submitCheckin(CheckinRequest request) {
        User user = userService.findUserOrThrow(request.getUserId());
        UserBaseline baseline = baselineRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Baseline not found for user: " + user.getId()));

        Map<String, String> answers = request.getAnswers();

        // Start from the user's most recent logged signal (or the baseline
        // itself if none exists yet), then nudge it based on what they
        // answered in the check-in — mirrors utils/attentionScore.js on
        // the frontend so both stay conceptually in sync.
        Optional<DailyHealthSignal> latestSignal = signalRepository.findByUserIdOrderByDateDescCreatedAtDesc(user.getId())
                .stream().findFirst();

        double recentSleep = latestSignal.map(DailyHealthSignal::getSleepHours).orElse(baseline.getAvgSleepHours());
        int recentSteps = latestSignal.map(DailyHealthSignal::getSteps).orElse(baseline.getAvgSteps());
        double recentMeals = latestSignal.map(s -> (double) s.getMealsCount()).orElse(baseline.getMealsPerDay());
        String recentMood = latestSignal.map(DailyHealthSignal::getMoodTrend).orElse(baseline.getMoodTrend());

        String sleepAnswer = answers.get("sleep");
        if ("Great".equalsIgnoreCase(sleepAnswer)) recentSleep = baseline.getAvgSleepHours();
        if ("Barely slept".equalsIgnoreCase(sleepAnswer)) recentSleep = 3.5;

        String energyAnswer = answers.get("energy");
        if ("High".equalsIgnoreCase(energyAnswer)) recentMood = "Steady";
        if ("Very low".equalsIgnoreCase(energyAnswer)) recentMood = "Very low";

        AttentionScoreResponse score = attentionScoreService.calculate(
                user, baseline, recentSleep, recentSteps, recentMeals, recentMood, true);
         DailyHealthSignal newSignal = new DailyHealthSignal();
newSignal.setUser(user);
newSignal.setDate(java.time.LocalDate.now());
newSignal.setSleepHours(recentSleep);
newSignal.setSteps(recentSteps);
newSignal.setMealsCount((int) Math.round(recentMeals));
newSignal.setMoodTrend(recentMood);

signalRepository.save(newSignal);

        Checkin checkin = new Checkin();
        checkin.setUser(user);
        checkin.setResultingScore(score.getValue());
        Checkin savedCheckin = checkinRepository.save(checkin);

        for (Map.Entry<String, String> entry : answers.entrySet()) {
            CheckinAnswer answer = new CheckinAnswer();
            answer.setCheckin(savedCheckin);
            answer.setQuestionId(entry.getKey());
            answer.setAnswer(entry.getValue());
            answerRepository.save(answer);
        }

        return new CheckinResponse(savedCheckin.getId(), score, recommendationFor(score.getValue()));
    }

    public CheckinResponse getCheckin(Long checkinId) {
        Checkin checkin = checkinRepository.findById(checkinId)
                .orElseThrow(() -> new ResourceNotFoundException("Checkin not found: " + checkinId));

        // Rebuild a lightweight score response from what was stored on the
        // checkin itself (full reasons live on the AiAttentionScore record,
        // kept simple here since this endpoint is for looking up history).
        AttentionScoreResponse score = new AttentionScoreResponse(
                checkin.getResultingScore(), classify(checkin.getResultingScore()), List.of());

        return new CheckinResponse(checkin.getId(), score, recommendationFor(checkin.getResultingScore()));
    }

    private String classify(int value) {
        if (value > 80) return "High attention";
        if (value > 60) return "Moderate change detected";
        if (value > 30) return "Mild change";
        return "Normal";
    }

    private String recommendationFor(int score) {
        if (score > 80) return "Consider reaching out to someone you trust today, and prioritize rest tonight.";
        if (score > 60) return "Try an earlier wind-down tonight and a short walk tomorrow morning.";
        if (score > 30) return "Keep an eye on your sleep and meals over the next couple of days.";
        return "Everything looks close to your normal routine — keep it up.";
    }
}

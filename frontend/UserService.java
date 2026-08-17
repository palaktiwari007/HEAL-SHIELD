package com.healshield.service;

import com.healshield.dto.UserCreateRequest;
import com.healshield.dto.UserResponse;
import com.healshield.entity.ConsentSetting;
import com.healshield.entity.User;
import com.healshield.entity.UserBaseline;
import com.healshield.exception.ResourceNotFoundException;
import com.healshield.repository.ConsentSettingRepository;
import com.healshield.repository.UserBaselineRepository;
import com.healshield.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final UserBaselineRepository baselineRepository;
    private final ConsentSettingRepository consentRepository;

    public UserService(UserRepository userRepository,
                        UserBaselineRepository baselineRepository,
                        ConsentSettingRepository consentRepository) {
        this.userRepository = userRepository;
        this.baselineRepository = baselineRepository;
        this.consentRepository = consentRepository;
    }

    public UserResponse createUser(UserCreateRequest request) {
        User user = new User();
        user.setName(request.getName());
        user.setAge(request.getAge());
        user.setEmail(request.getEmail());
        User saved = userRepository.save(user);

        // Give every new user a default (empty) baseline and consent record
        // so downstream endpoints never hit a missing-row surprise.
        UserBaseline baseline = new UserBaseline();
        baseline.setUser(saved);
        baseline.setAvgSleepHours(0.0);
        baseline.setAvgSteps(0);
        baseline.setMealsPerDay(0.0);
        baseline.setMoodTrend("Steady");
        baseline.setRoutineConsistency(100);
        baselineRepository.save(baseline);

        ConsentSetting consent = new ConsentSetting();
        consent.setUser(saved);
        consentRepository.save(consent);

        return toResponse(saved);
    }

    public UserResponse getUser(Long id) {
        User user = findUserOrThrow(id);
        return toResponse(user);
    }

    public User findUserOrThrow(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + id));
    }

    private UserResponse toResponse(User user) {
        return new UserResponse(user.getId(), user.getName(), user.getAge(), user.getEmail());
    }
}

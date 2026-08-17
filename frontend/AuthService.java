package com.healshield.service;

import com.healshield.dto.AuthResponse;
import com.healshield.dto.LoginRequest;
import com.healshield.dto.SignupRequest;
import com.healshield.dto.UserResponse;
import com.healshield.entity.ConsentSetting;
import com.healshield.entity.User;
import com.healshield.entity.UserBaseline;
import com.healshield.exception.ResourceNotFoundException;
import com.healshield.repository.ConsentSettingRepository;
import com.healshield.repository.UserBaselineRepository;
import com.healshield.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final UserBaselineRepository baselineRepository;
    private final ConsentSettingRepository consentRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenStore tokenStore;

    public AuthService(UserRepository userRepository,
                        UserBaselineRepository baselineRepository,
                        ConsentSettingRepository consentRepository,
                        PasswordEncoder passwordEncoder,
                        TokenStore tokenStore) {
        this.userRepository = userRepository;
        this.baselineRepository = baselineRepository;
        this.consentRepository = consentRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenStore = tokenStore;
    }

    public AuthResponse signup(SignupRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("An account with this email already exists.");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        User saved = userRepository.save(user);

        // Every new account gets a starter baseline and consent record so
        // the dashboard, baseline, and privacy screens all have something
        // sensible to show immediately after signup.
        UserBaseline baseline = new UserBaseline();
        baseline.setUser(saved);
        baseline.setAvgSleepHours(7.0);
        baseline.setAvgSteps(5800);
        baseline.setMealsPerDay(3.0);
        baseline.setMoodTrend("Steady");
        baseline.setRoutineConsistency(91);
        baselineRepository.save(baseline);

        ConsentSetting consent = new ConsentSetting();
        consent.setUser(saved);
        consentRepository.save(consent);

        String token = tokenStore.issueToken(saved.getId());
        return new AuthResponse(token, toUserResponse(saved));
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Incorrect email or password."));

        if (user.getPasswordHash() == null || !passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Incorrect email or password.");
        }

        String token = tokenStore.issueToken(user.getId());
        return new AuthResponse(token, toUserResponse(user));
    }

    // Used by AuthController's GET /api/auth/me, and available for any
    // future endpoint that needs "who is this token for".
    public UserResponse getUserForToken(String token) {
        Long userId = tokenStore.resolveUserId(token);
        if (userId == null) {
            throw new ResourceNotFoundException("Invalid or expired session token");
        }
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userId));
        return toUserResponse(user);
    }

    public void logout(String token) {
        tokenStore.revoke(token);
    }

    private UserResponse toUserResponse(User user) {
        return new UserResponse(user.getId(), user.getName(), user.getAge(), user.getEmail());
    }
}

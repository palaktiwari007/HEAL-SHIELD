package com.healshield.service;

import com.healshield.dto.ConsentUpdateRequest;
import com.healshield.entity.ConsentSetting;
import com.healshield.entity.User;
import com.healshield.repository.ConsentSettingRepository;
import org.springframework.stereotype.Service;

// Reads and updates the three privacy ON/OFF toggles. The user is always in
// control of their own data — this service is intentionally simple, with no
// hidden defaults that silently re-enable something the user turned off.
@Service
public class ConsentService {

    private final ConsentSettingRepository consentRepository;
    private final UserService userService;

    public ConsentService(ConsentSettingRepository consentRepository, UserService userService) {
        this.consentRepository = consentRepository;
        this.userService = userService;
    }

    public ConsentSetting updateConsent(Long userId, ConsentUpdateRequest request) {
        User user = userService.findUserOrThrow(userId);
        ConsentSetting setting = consentRepository.findByUserId(userId).orElseGet(() -> {
            ConsentSetting fresh = new ConsentSetting();
            fresh.setUser(user);
            return fresh;
        });

        setting.setRoutineAnalysis(request.isRoutineAnalysis());
        setting.setEmergencySharing(request.isEmergencySharing());
        setting.setAiExplanations(request.isAiExplanations());

        return consentRepository.save(setting);
    }

    public ConsentSetting getConsent(Long userId) {
        return consentRepository.findByUserId(userId).orElseGet(() -> {
            ConsentSetting defaults = new ConsentSetting();
            defaults.setUser(userService.findUserOrThrow(userId));
            return defaults;
        });
    }
}

package com.healshield.service;

import com.healshield.dto.EmergencyEventResponse;
import com.healshield.entity.EmergencyContact;
import com.healshield.entity.EmergencyEvent;
import com.healshield.entity.User;
import com.healshield.exception.ResourceNotFoundException;
import com.healshield.repository.EmergencyContactRepository;
import com.healshield.repository.EmergencyEventRepository;
import org.springframework.stereotype.Service;

import java.util.concurrent.ThreadLocalRandom;

// Simulated SOS flow. IMPORTANT: this never sends a real SMS/call — it only
// creates a database record and returns what a real alert would have
// contained, exactly as required for the hackathon prototype.
@Service
public class EmergencyService {

    private final EmergencyEventRepository eventRepository;
    private final EmergencyContactRepository contactRepository;
    private final UserService userService;

    public EmergencyService(EmergencyEventRepository eventRepository,
                             EmergencyContactRepository contactRepository,
                             UserService userService) {
        this.eventRepository = eventRepository;
        this.contactRepository = contactRepository;
        this.userService = userService;
    }

    public EmergencyEventResponse createEvent(Long userId) {
        User user = userService.findUserOrThrow(userId);
        EmergencyContact contact = contactRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No trusted emergency contact saved for user: " + userId));

        EmergencyEvent event = new EmergencyEvent();
        event.setUser(user);
        event.setEventCode("EV-" + ThreadLocalRandom.current().nextInt(100000, 999999));
        event.setLocation("Sector 4, Green Park Residency (simulated)");
        EmergencyEvent saved = eventRepository.save(event);

        return new EmergencyEventResponse(
                saved.getEventCode(), saved.getLocation(), saved.getStatus(),
                contact.getName(), contact.getPhone());
    }

    public EmergencyContact getContact(Long userId) {
        return contactRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No trusted emergency contact saved for user: " + userId));
    }

    public EmergencyContact saveContact(Long userId, EmergencyContact contact) {
        User user = userService.findUserOrThrow(userId);
        contact.setUser(user);
        return contactRepository.save(contact);
    }
}

package com.healshield.service;

import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

// ============================================================================
// A deliberately simple, prototype-friendly session store: random tokens
// mapped to a user id, kept in memory. No JWT library, no external session
// store — good enough for a hackathon demo, and easy to read.
//
// Trade-off: tokens are lost if the backend restarts, and this doesn't
// scale past a single server instance. Swap for JWT or a Redis-backed
// session store before using this in production.
// ============================================================================
@Component
public class TokenStore {

    private final Map<String, Long> tokenToUserId = new ConcurrentHashMap<>();

    public String issueToken(Long userId) {
        String token = UUID.randomUUID().toString().replace("-", "");
        tokenToUserId.put(token, userId);
        return token;
    }

    public Long resolveUserId(String token) {
        return tokenToUserId.get(token);
    }

    public void revoke(String token) {
        tokenToUserId.remove(token);
    }
}

package com.nexusai.application.dto.auth;

import com.nexusai.domain.model.User;
import lombok.Builder;
import lombok.Data;

import java.util.UUID;

/**
 * AuthResponse — Returned after successful login or register
 *
 * We return both access token and refresh token.
 * The frontend stores the access token in memory (not localStorage)
 * and the refresh token in an HttpOnly cookie.
 *
 * Security note: HttpOnly cookies cannot be accessed by JavaScript,
 * which prevents XSS attacks from stealing the refresh token.
 */
@Data
@Builder
public class AuthResponse {
    private String accessToken;
    private String tokenType;
    private long expiresIn;
    private UserSummary user;

    @Data
    @Builder
    public static class UserSummary {
        private UUID id;
        private String name;
        private String email;
        private User.UserRole role;
    }
}

package com.nexusai.application.usecase.auth;

import com.nexusai.application.dto.auth.AuthResponse;
import com.nexusai.application.dto.auth.LoginRequest;
import com.nexusai.domain.exception.AuthenticationException;
import com.nexusai.domain.model.User;
import com.nexusai.domain.repository.UserRepository;
import com.nexusai.infrastructure.security.JwtService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

/**
 * LoginUserUseCase — Handles user authentication
 *
 * Security note: We intentionally return the SAME error message
 * for "user not found" and "wrong password". If we returned different
 * messages, attackers could enumerate valid email addresses.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class LoginUserUseCase {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthResponse execute(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new AuthenticationException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            log.warn("Failed login attempt for: {}", request.getEmail());
            throw new AuthenticationException("Invalid email or password");
        }

        if (!user.isEnabled()) {
            throw new AuthenticationException("Account is disabled");
        }

        log.info("User logged in: {}", user.getEmail());
        String accessToken = jwtService.generateAccessToken(
            user.getId(), user.getEmail(), user.getRole().name()
        );

        return AuthResponse.builder()
            .accessToken(accessToken)
            .tokenType("Bearer")
            .expiresIn(86400)
            .user(AuthResponse.UserSummary.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .build())
            .build();
    }
}

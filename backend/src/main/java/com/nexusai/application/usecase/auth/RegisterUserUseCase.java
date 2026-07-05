package com.nexusai.application.usecase.auth;

import com.nexusai.application.dto.auth.AuthResponse;
import com.nexusai.application.dto.auth.RegisterRequest;
import com.nexusai.domain.exception.DuplicateResourceException;
import com.nexusai.domain.model.User;
import com.nexusai.domain.repository.UserRepository;
import com.nexusai.infrastructure.security.JwtService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * RegisterUserUseCase — Handles new user registration
 *
 * Responsibilities:
 * 1. Check email uniqueness
 * 2. Hash password with BCrypt
 * 3. Persist user
 * 4. Generate and return JWT tokens
 *
 * This is a USE CASE — it orchestrates domain objects and
 * infrastructure services to complete one business operation.
 * It contains NO HTTP, NO Spring MVC, NO response entities.
 * This makes it independently unit-testable.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class RegisterUserUseCase {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @Transactional
    public AuthResponse execute(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email already registered: " + request.getEmail());
        }

        User user = User.builder()
            .name(request.getName())
            .email(request.getEmail())
            .passwordHash(passwordEncoder.encode(request.getPassword()))
            .role(User.UserRole.MEMBER)
            .build();

        user = userRepository.save(user);
        log.info("New user registered: {} ({})", user.getEmail(), user.getId());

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

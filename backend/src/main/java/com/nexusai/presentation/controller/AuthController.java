package com.nexusai.presentation.controller;

import com.nexusai.application.dto.auth.AuthResponse;
import com.nexusai.application.dto.auth.LoginRequest;
import com.nexusai.application.dto.auth.RegisterRequest;
import com.nexusai.application.usecase.auth.LoginUserUseCase;
import com.nexusai.application.usecase.auth.RegisterUserUseCase;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * AuthController — Authentication REST endpoints
 *
 * Public endpoints (no JWT required):
 *   POST /api/v1/auth/register
 *   POST /api/v1/auth/login
 *
 * The controller is intentionally thin — it only:
 * 1. Validates the request (@Valid)
 * 2. Calls the use case
 * 3. Returns the response
 *
 * NO business logic lives here. That belongs in the use case.
 */
@RestController
@RequestMapping("/v1/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication", description = "Register, login, and token management")
public class AuthController {

    private final RegisterUserUseCase registerUserUseCase;
    private final LoginUserUseCase loginUserUseCase;

    @PostMapping("/register")
    @Operation(summary = "Register a new user")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(registerUserUseCase.execute(request));
    }

    @PostMapping("/login")
    @Operation(summary = "Login and receive JWT")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(loginUserUseCase.execute(request));
    }
}

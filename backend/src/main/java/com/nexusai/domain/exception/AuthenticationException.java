package com.nexusai.domain.exception;

import org.springframework.http.HttpStatus;

public class AuthenticationException extends NexusAiException {
    public AuthenticationException(String message) {
        super("AUTHENTICATION_FAILED", message, HttpStatus.UNAUTHORIZED);
    }
}

package com.nexusai.domain.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

/**
 * NexusAiException — Base exception for all domain errors
 *
 * Using a typed exception hierarchy (instead of generic RuntimeException)
 * allows the global exception handler to return the correct HTTP status
 * and error code without messy instanceof checks.
 */
@Getter
public class NexusAiException extends RuntimeException {
    private final String errorCode;
    private final HttpStatus httpStatus;

    public NexusAiException(String errorCode, String message, HttpStatus httpStatus) {
        super(message);
        this.errorCode = errorCode;
        this.httpStatus = httpStatus;
    }
}

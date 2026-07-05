package com.nexusai.domain.exception;

import org.springframework.http.HttpStatus;

public class DuplicateResourceException extends NexusAiException {
    public DuplicateResourceException(String message) {
        super("DUPLICATE_RESOURCE", message, HttpStatus.CONFLICT);
    }
}
